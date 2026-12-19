import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import { and, eq, gt } from "drizzle-orm"
import type { Context, Hono } from "hono"
import { deleteCookie, getCookie, setCookie } from "hono/cookie"
import { db } from "@/lib/db"
import { users, sessions, profiles } from "@/lib/db/schema"
import { requestContext } from "@/shims/context"

/**
 * Autenticación propia: correo + contraseña, sin servicios externos.
 *  - Contraseñas: scrypt (incluido en Node) con sal propia por usuario.
 *  - Sesiones: token aleatorio en cookie HttpOnly; en la base solo se guarda su SHA-256,
 *    así un volcado de la tabla `sessions` no sirve para suplantar a nadie.
 */

export interface AppSession {
  user: { id: string; name?: string | null; email?: string | null; image?: string | null; role?: string }
  expires: string
}

const COOKIE = "v1tr0_session"
const SESSION_DAYS = 30
const N = 32768, R = 8, P = 1, KEYLEN = 64

// ---------------------------------------------------------------- contraseñas

const derive = (password: string, salt: Buffer, n = N, r = R, p = P) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, KEYLEN, { N: n, r, p, maxmem: 128 * n * r + 1024 * 1024 }, (e, k) =>
      e ? reject(e) : resolve(k),
    ),
  )

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16)
  const key = await derive(password, salt)
  return ["scrypt", N, R, P, salt.toString("base64"), key.toString("base64")].join("$")
}

export async function verifyPassword(password: string, stored: string | null | undefined): Promise<boolean> {
  // Si no hay cuenta o contraseña se calcula igual un hash: el tiempo de respuesta no delata si el correo existe.
  const parts = stored?.split("$")
  if (!parts || parts.length !== 6 || parts[0] !== "scrypt") {
    await derive(password, DUMMY_SALT)
    return false
  }
  const [, n, r, p, salt, hash] = parts
  const expected = Buffer.from(hash, "base64")
  const actual = await derive(password, Buffer.from(salt, "base64"), Number(n), Number(r), Number(p))
  return expected.length === actual.length && timingSafeEqual(expected, actual)
}
const DUMMY_SALT = randomBytes(16)

/** Mismas reglas que muestra el formulario de registro. */
export function passwordProblem(password: unknown): string | null {
  if (typeof password !== "string") return "Contraseña inválida"
  if (password.length < 8) return "La contraseña debe tener al menos 8 caracteres"
  if (password.length > 128) return "La contraseña es demasiado larga"
  if (!/\d/.test(password) || !/[A-Z]/.test(password) || !/[^A-Za-z0-9]/.test(password))
    return "Usa al menos una mayúscula, un número y un símbolo"
  return null
}

// ------------------------------------------------------------------- sesiones

const sha = (token: string) => createHash("sha256").update(token).digest("hex")

function isSecure(req: Request) {
  return (req.headers.get("x-forwarded-proto") ?? new URL(req.url).protocol.replace(":", "")) === "https"
}

async function startSession(c: Context, userId: string) {
  const token = randomBytes(32).toString("base64url")
  const expires = new Date(Date.now() + SESSION_DAYS * 86_400_000)
  await db.insert(sessions).values({ sessionToken: sha(token), userId, expires })
  setCookie(c, COOKIE, token, {
    httpOnly: true,
    secure: isSecure(c.req.raw),
    sameSite: "Lax",
    path: "/",
    expires,
  })
}

async function sessionFromRequest(req: Request): Promise<AppSession | null> {
  const raw = req.headers.get("cookie")
  const token = raw?.split(/;\s*/).find((x) => x.startsWith(COOKIE + "="))?.slice(COOKIE.length + 1)
  if (!token) return null
  const row = await db
    .select({ user: users, expires: sessions.expires, role: profiles.role })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .leftJoin(profiles, eq(profiles.id, users.id))
    .where(and(eq(sessions.sessionToken, sha(token)), gt(sessions.expires, new Date())))
    .then((r) => r[0])
  if (!row) return null
  return {
    expires: row.expires.toISOString(),
    user: {
      id: row.user.id,
      name: row.user.name ?? null,
      email: row.user.email ?? null,
      image: row.user.image ?? null,
      role: row.role ?? "client",
    },
  }
}

const cache = new WeakMap<Request, Promise<AppSession | null>>()

/** Sesión de la petición en curso. Las rutas importadas la llaman igual que antes. */
export async function auth(): Promise<AppSession | null> {
  const ctx = requestContext.getStore()
  if (!ctx) return null
  let pending = cache.get(ctx.request)
  if (!pending) {
    pending = sessionFromRequest(ctx.request)
    cache.set(ctx.request, pending)
  }
  return pending
}

// ------------------------------------------------------------------- límites

/** Intentos fallidos por correo: 5 cada 15 minutos (además del límite por IP). */
const fallos = new Map<string, { n: number; reset: number }>()
setInterval(() => {
  const now = Date.now()
  for (const [k, v] of fallos) if (v.reset <= now) fallos.delete(k)
}, 60_000).unref()
const bloqueado = (email: string) => (fallos.get(email)?.n ?? 0) >= 5 && (fallos.get(email)?.reset ?? 0) > Date.now()
function registrarFallo(email: string) {
  const e = fallos.get(email)
  if (!e || e.reset <= Date.now()) fallos.set(email, { n: 1, reset: Date.now() + 15 * 60_000 })
  else e.n += 1
}

// --------------------------------------------------------------------- rutas

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")

export function mountAuth(app: Hono) {
  app.get("/api/auth/session", async (c) => c.json(await sessionFromRequest(c.req.raw)))

  // Sin registro público: las cuentas se crean por dentro (scripts/user-admin.mjs create-user).

  app.post("/api/auth/login", async (c) => {
    const body = (await c.req.json().catch(() => ({}))) as Record<string, any>
    const email = clean(body.email, 254).toLowerCase()
    const password = typeof body.password === "string" ? body.password.slice(0, 128) : ""
    if (!email || !password) return c.json({ error: "Credenciales inválidas" }, 400)
    if (bloqueado(email)) return c.json({ error: "Demasiados intentos. Espera 15 minutos." }, 429)

    const user = await db.select().from(users).where(eq(users.email, email)).then((r) => r[0])
    const ok = await verifyPassword(password, user?.passwordHash)
    if (!user || !ok) {
      registrarFallo(email)
      return c.json({ error: "Credenciales inválidas" }, 401)
    }
    fallos.delete(email)
    await startSession(c, user.id)
    return c.json({ ok: true })
  })

  app.post("/api/auth/logout", async (c) => {
    const token = getCookie(c, COOKIE)
    if (token) await db.delete(sessions).where(eq(sessions.sessionToken, sha(token)))
    deleteCookie(c, COOKIE, { path: "/" })
    return c.json({ ok: true })
  })

  /** Cambio de contraseña: exige la actual y cierra las demás sesiones. */
  app.post("/api/auth/password", async (c) => {
    const session = await sessionFromRequest(c.req.raw)
    if (!session) return c.json({ error: "No autenticado" }, 401)
    const body = (await c.req.json().catch(() => ({}))) as Record<string, any>
    const problem = passwordProblem(body.newPassword)
    if (problem) return c.json({ error: problem }, 400)
    const user = await db.select().from(users).where(eq(users.id, session.user.id)).then((r) => r[0])
    if (!(await verifyPassword(String(body.currentPassword ?? ""), user?.passwordHash)))
      return c.json({ error: "La contraseña actual no es correcta" }, 400)
    await db.update(users).set({ passwordHash: await hashPassword(body.newPassword) }).where(eq(users.id, session.user.id))
    await db.delete(sessions).where(eq(sessions.userId, session.user.id))
    await startSession(c, session.user.id)
    return c.json({ ok: true })
  })
}
