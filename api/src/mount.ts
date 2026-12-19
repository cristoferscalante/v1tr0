import type { Hono } from "hono"
import { NextRequest } from "@/shims/next-server"
import { requestContext } from "@/shims/context"
import { routes } from "./routes.generated"

type Handler = (req: NextRequest, ctx: { params: Promise<Record<string, string>> }) => Promise<Response> | Response
export type RouteModule = Partial<Record<"GET" | "POST" | "PUT" | "PATCH" | "DELETE", Handler>>

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const

/** Monta cada route.ts (convención de Next) como una ruta de Hono. */
export function mountRoutes(app: Hono) {
  for (const { path, mod } of routes) {
    for (const method of METHODS) {
      const handler = mod[method]
      if (!handler) continue
      app.on(method, path, async (c) => {
        try {
          // La petición de @hono/node-server es un envoltorio ligero: se reconstruye una Request estándar.
          const hasBody = method !== "GET"
          const request = new NextRequest(c.req.url, {
            method,
            headers: c.req.raw.headers,
            body: hasBody ? await c.req.arrayBuffer() : undefined,
          })
          return await requestContext.run({ request }, () =>
            handler(request, { params: Promise.resolve(c.req.param() as Record<string, string>) }),
          )
        } catch (error) {
          console.error(`[api] ${method} ${path}`, error)
          return c.json({ error: "Error interno del servidor" }, 500)
        }
      })
    }
  }
}
