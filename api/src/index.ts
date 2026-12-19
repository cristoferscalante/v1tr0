import { Hono } from "hono"
import { serve } from "@hono/node-server"
import { compress } from "hono/compress"
import { secureHeaders } from "hono/secure-headers"
import { bodyLimit } from "hono/body-limit"
import { mountAuth } from "@/auth"
import { mountRoutes } from "./mount"
import { rateLimit } from "./rate-limit"
import { runMigrations } from "./migrate"

const app = new Hono()

app.use("*", compress())
app.use("*", secureHeaders())
// 2 MB por defecto; las subidas de imágenes del admin admiten 6 MB (el archivo máximo es de 5 MB).
const limiteGeneral = bodyLimit({ maxSize: 2 * 1024 * 1024 })
const limiteSubidas = bodyLimit({ maxSize: 6 * 1024 * 1024 })
app.use("/api/*", (c, next) => (c.req.path === "/api/admin/uploads" ? limiteSubidas(c, next) : limiteGeneral(c, next)))

// Límite general por IP; los formularios públicos tienen uno más estricto.
app.use("/api/*", rateLimit({ windowMs: 60_000, max: 240 }))
for (const p of ["/api/contact", "/api/unified-contact", "/api/newsletter", "/api/quotes", "/api/meetings", "/api/checkout"]) {
  app.use(p, rateLimit({ windowMs: 60_000, max: 8, methods: ["POST"] }))
}

// Credenciales: límite estricto por IP (además del bloqueo por correo en auth.ts).
for (const p of ["/api/auth/login", "/api/auth/password"]) {
  app.use(p, rateLimit({ windowMs: 60_000, max: 10, methods: ["POST"] }))
}

// CSRF: una petición que cambia datos y trae Origin debe venir de nuestro propio sitio.
// (Los webhooks de servidor a servidor no envían Origin; la cookie además es SameSite=Lax.)
app.use("/api/*", async (c, next) => {
  if (["GET", "HEAD", "OPTIONS"].includes(c.req.method)) return next()
  const origin = c.req.header("origin")
  if (origin) {
    const host = c.req.header("x-forwarded-host") ?? c.req.header("host")
    let ok = false
    try {
      ok = new URL(origin).host === host
    } catch {}
    if (!ok) return c.json({ error: "Origen no permitido" }, 403)
  }
  return next()
})

app.get("/health", (c) => c.json({ ok: true }))

mountAuth(app)

mountRoutes(app)

app.notFound((c) => c.json({ error: "No encontrado" }, 404))

if (process.env.RUN_MIGRATIONS === "true") await runMigrations()

const port = Number(process.env.PORT ?? 8000)
serve({ fetch: app.fetch, port }, () => console.log(`[api] escuchando en :${port}`))
