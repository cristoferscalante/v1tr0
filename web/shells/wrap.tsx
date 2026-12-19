"use client"

import { useMemo, type ComponentType } from "react"
import { Root } from "./Root"

type AnyProps = Record<string, any>

/** Parámetros de ruta leídos de la URL en el navegador (`/tienda/:slug` → { slug }). Para páginas sin prerender por slug. */
function paramsFromLocation(pattern: string): Record<string, string> {
  const segs = pattern.split("/").filter(Boolean)
  const parts = (typeof window !== "undefined" ? window.location.pathname : "").split("/").filter(Boolean)
  const out: Record<string, string> = {}
  segs.forEach((seg, i) => {
    if (seg.startsWith(":")) out[seg.slice(1)] = decodeURIComponent(parts[i] ?? "")
  })
  return out
}

export function wrap(Layout: ComponentType<{ children: React.ReactNode }> | null) {
  return function island<P extends AnyProps>(Page: ComponentType<P>, opts: { routeParams?: string } = {}) {
    return function Island({ path, pageProps }: { path?: string; pageProps?: P }) {
      // Parámetros como objeto plano (no Promise): se conocen en el build o se leen de la URL en el navegador.
      const params = useMemo(
        () => (pageProps as AnyProps | undefined)?.params ?? (opts.routeParams ? paramsFromLocation(opts.routeParams) : undefined),
        [pageProps],
      )
      const content = <Page {...(pageProps as P)} {...(params ? ({ params } as unknown as Partial<P>) : {})} />
      return <Root path={path}>{Layout ? <Layout>{content}</Layout> : content}</Root>
    }
  }
}

