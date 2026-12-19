import { useEffect, useState } from "react"

/** Segmento n (0 = primero) de la URL actual; vacío en el servidor. Para rutas con parámetro resueltas en el navegador. */
export function usePathSegment(n: number): string | null {
  const [value, setValue] = useState<string | null>(null)
  useEffect(() => {
    const seg = window.location.pathname.split("/").filter(Boolean)[n]
    setValue(seg ? decodeURIComponent(seg) : null)
  }, [n])
  return value
}
