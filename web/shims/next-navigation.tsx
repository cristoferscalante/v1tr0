import { useMemo } from "react"
import { useCurrentPath } from "./path-context"

class NotFoundSignal extends Error {
  digest = "NEXT_NOT_FOUND"
  constructor() {
    super("NEXT_NOT_FOUND")
  }
}
class RedirectSignal extends Error {
  constructor(public url: string) {
    super("NEXT_REDIRECT")
  }
}

export function notFound(): never {
  throw new NotFoundSignal()
}

export function redirect(url: string): never {
  if (typeof window !== "undefined") window.location.replace(url)
  throw new RedirectSignal(url)
}

export function usePathname(): string {
  return useCurrentPath()
}

export function useSearchParams(): URLSearchParams {
  return useMemo(() => new URLSearchParams(typeof window !== "undefined" ? window.location.search : ""), [])
}

export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  return {} as T
}

export function useRouter() {
  return useMemo(
    () => ({
      push: (url: string) => window.location.assign(url),
      replace: (url: string) => window.location.replace(url),
      back: () => window.history.back(),
      forward: () => window.history.forward(),
      refresh: () => window.location.reload(),
      prefetch: (_url: string) => {},
    }),
    [],
  )
}
