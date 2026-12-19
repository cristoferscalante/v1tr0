import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export interface Session {
  user: { id: string; name?: string | null; email?: string | null; image?: string | null; role?: string }
  expires: string
}

type Status = "loading" | "authenticated" | "unauthenticated"

interface Ctx {
  data: Session | null
  status: Status
  update: () => Promise<Session | null>
}

const SessionContext = createContext<Ctx>({ data: null, status: "loading", update: async () => null })

async function fetchSession(): Promise<Session | null> {
  try {
    const res = await fetch("/api/auth/session", { credentials: "same-origin" })
    if (!res.ok) return null
    const json = (await res.json()) as Session | null
    return json?.user ? json : null
  } catch {
    return null
  }
}

/** Cliente mínimo de la sesión propia (cookie HttpOnly): GET /api/auth/session. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Session | null>(null)
  const [status, setStatus] = useState<Status>("loading")

  const update = useCallback(async () => {
    const s = await fetchSession()
    setData(s)
    setStatus(s ? "authenticated" : "unauthenticated")
    return s
  }, [])

  useEffect(() => {
    void update()
  }, [update])

  const value = useMemo(() => ({ data, status, update }), [data, status, update])
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  return useContext(SessionContext)
}

/** Autenticación propia: el servidor (Hono) sirve /api/auth/{session,login,register,logout}. */
async function postJson(url: string, body: unknown): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    const json = (await res.json().catch(() => ({}))) as { error?: string }
    return res.ok ? { ok: true } : { ok: false, error: json.error ?? "Error" }
  } catch {
    return { ok: false, error: "Sin conexión con el servidor" }
  }
}

export async function signIn(
  provider: string = "credentials",
  options: { email?: string; password?: string; callbackUrl?: string; redirect?: boolean; [k: string]: unknown } = {},
): Promise<{ error?: string; ok?: boolean } | undefined> {
  if (provider !== "credentials") return { error: "ProviderNotSupported" }
  const r = await postJson("/api/auth/login", { email: options.email, password: options.password })
  if (!r.ok) return { error: r.error ?? "CredentialsSignin" }
  return { ok: true }
}

export async function signOut(options: { callbackUrl?: string } = {}) {
  await postJson("/api/auth/logout", {})
  window.location.assign(options.callbackUrl ?? "/")
}
