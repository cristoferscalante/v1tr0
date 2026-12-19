import type { MiddlewareHandler } from "hono"

interface Options {
  windowMs: number
  max: number
  methods?: string[]
}

/** Ventana fija en memoria por IP. Suficiente para un solo contenedor; Nginx/Cloudflare filtran lo grueso. */
export function rateLimit({ windowMs, max, methods }: Options): MiddlewareHandler {
  const hits = new Map<string, { count: number; reset: number }>()
  setInterval(() => {
    const now = Date.now()
    for (const [k, v] of hits) if (v.reset <= now) hits.delete(k)
  }, windowMs).unref()

  return async (c, next) => {
    if (methods && !methods.includes(c.req.method)) return next()
    const ip = c.req.header("cf-connecting-ip") ?? c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ?? "local"
    const now = Date.now()
    const entry = hits.get(ip)
    if (!entry || entry.reset <= now) {
      hits.set(ip, { count: 1, reset: now + windowMs })
      return next()
    }
    entry.count += 1
    if (entry.count > max) {
      c.header("Retry-After", String(Math.ceil((entry.reset - now) / 1000)))
      return c.json({ error: "Demasiadas solicitudes" }, 429)
    }
    return next()
  }
}
