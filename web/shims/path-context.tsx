import { createContext, useContext } from "react"

/** Ruta de la página, fijada por la isla para que el HTML del servidor y el del cliente coincidan. */
export const PathContext = createContext<string | null>(null)

export function useCurrentPath(): string {
  const fromContext = useContext(PathContext)
  if (fromContext !== null) return fromContext
  return typeof window !== "undefined" ? window.location.pathname : "/"
}
