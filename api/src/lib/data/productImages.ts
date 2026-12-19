/**
 * Imágenes de respaldo del catálogo.
 *
 * Los productos de la base todavía no traen imágenes propias, así que aquí
 * resolvemos una pertinente: primero por slug y, si no hay, por categoría.
 * En cuanto un producto tenga su propia imagen, esta tabla deja de aplicarse.
 */

const BY_SLUG: Record<string, string> = {
  // Piezas de marca ya existentes en el proyecto
  "sistema-pos": "/imagenes/tienda/pos.webp",
  "sistema-comunicacion-descentralizado": "/imagenes/tienda/heltec-duo-con-efecto.webp",
  "kit-hardware-basico": "/imagenes/tienda/hardware-pos.webp",
  "app-mobile-pos": "/imagenes/tienda/mobilepos.webp",
}

const BY_CATEGORY: Record<string, string> = {
  ciberseguridad: "/imagenes/tienda/ciberseguridad.webp",
  facturacion: "/imagenes/tienda/pos.webp",
  hardware: "/imagenes/tienda/hardware-pos.webp",
  iot: "/imagenes/tienda/iot.webp",
  desarrollo: "/imagenes/tienda/desarrollo.webp",
  comunicacion: "/imagenes/tienda/heltec-duo-con-efecto.webp",
  consultoria: "/imagenes/tienda/consultoria.webp",
}

const FALLBACK = "/imagenes/tienda/desarrollo.webp"

export function resolveProductImage(
  { image, slug, category }: { image?: string | null; slug?: string; category?: string }
): string {
  if (image) { return image }
  if (slug && BY_SLUG[slug]) { return BY_SLUG[slug]! }
  if (category && BY_CATEGORY[category]) { return BY_CATEGORY[category]! }
  return FALLBACK
}
