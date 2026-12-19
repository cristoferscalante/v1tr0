import type { UbicacionPage } from "./tipos"
import { pitalito } from "./pitalito"
import { huila } from "./huila"
import { colombia } from "./colombia"
import { surHuilaPages } from "./sur-huila"
import { surColombiaPages } from "./sur-colombia"
import { capitalesPages } from "./capitales"

/**
 * Registro de páginas por ubicación (19 plazas de alto valor, sin doorway pages).
 *
 * - Sede y departamento: Pitalito, Huila
 * - Sur de Colombia: Neiva, Garzón, La Plata, San Agustín (e Isnos/Macizo),
 *   Florencia (Caquetá), Popayán (Cauca), Mocoa (Putumayo), Pasto (Nariño), Ibagué (Tolima)
 * - Capitales de Colombia: Bogotá, Medellín, Cali, Barranquilla, Bucaramanga, Cartagena, Pereira
 * - Cobertura nacional: Colombia
 *
 * La ruta dinámica `/[ubicacion]`, los datos estructurados, `/cobertura`,
 * `/sitemap.xml` y `/llms.txt` salen automáticamente de este registro.
 */
export const ubicacionPages: UbicacionPage[] = [
  pitalito,
  huila,
  ...surHuilaPages,
  ...surColombiaPages,
  ...capitalesPages,
  colombia,
]

export function getUbicacionPage(slug: string): UbicacionPage | undefined {
  return ubicacionPages.find((page) => page.slug === slug)
}

/** Plazas destacadas que viven en el pie de página para distribuir autoridad sin saturar enlaces. */
export const footerUbicacionSlugs = [
  "desarrollo-de-software-pitalito",
  "desarrollo-de-software-huila",
  "desarrollo-de-software-neiva",
  "desarrollo-de-software-florencia",
  "desarrollo-de-software-popayan",
  "desarrollo-de-software-mocoa",
  "desarrollo-de-software-pasto",
  "desarrollo-de-software-bogota",
  "desarrollo-de-software-medellin",
  "desarrollo-de-software-cali",
  "empresa-de-desarrollo-de-software-colombia",
] as const

export type { UbicacionPage, ZonaUbicacion } from "./tipos"
