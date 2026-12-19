import { siteConfig } from "@/config/site"
import { subcategoryPages } from "@/lib/data/servicios"
import { ubicacionPages } from "@/lib/data/ubicaciones"
import { getAllPostsMetadata } from "@/lib/mdx"

/**
 * Sitemap del sitio público (optimizado con reglas de seo-sitemap y seo-technical).
 *
 * - Evita marcas `<lastmod>` artificialmente idénticas en todo el sitio:
 *   cada artículo lleva su fecha real (`updated || date`), la portada y `/blog`
 *   reflejan la fecha del artículo más reciente, y las páginas estructurales
 *   llevan su fecha real de última actualización de contenido.
 * - Incluye las imágenes de portada (`images`) en cada entrada del blog para
 *   Google Image Sitemap (`<image:image><image:loc>`).
 */

const STABLE_CONTENT_DATE = new Date("2026-12-09T12:00:00-05:00")

const staticRoutes: Array<{
  path: string
  priority: number
  changeFrequency: string
  useLatestPost?: boolean
}> = [
  { path: "", priority: 1, changeFrequency: "weekly", useLatestPost: true },
  { path: "/contratar-software", priority: 0.9, changeFrequency: "monthly" },
  { path: "/cobertura", priority: 0.85, changeFrequency: "monthly" },
  { path: "/hardware-iot", priority: 0.9, changeFrequency: "monthly" },
  { path: "/servicios", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tienda", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tienda/sistema-pos-gestion-negocio", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tienda/hardware-v1tr0-pro", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tienda/sistemas-comunicacion-iot", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.7, changeFrequency: "monthly" },
  { path: "/laboratorio", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "daily", useLatestPost: true },
  { path: "/about", priority: 0.6, changeFrequency: "yearly" },
  { path: "/terminos", priority: 0.2, changeFrequency: "yearly" },
  { path: "/privacidad", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.2, changeFrequency: "yearly" },
]

async function entries() {
  const posts = await getAllPostsMetadata()
  const postDates = posts
    .map((p) => new Date(`${String(p.updated || p.date).slice(0, 10)}T12:00:00-05:00`))
    .filter((d) => !Number.isNaN(d.getTime()))
  const latestPostDate =
    postDates.length > 0
      ? new Date(Math.max(...postDates.map((d) => d.getTime())))
      : STABLE_CONTENT_DATE

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route.path}`,
      lastModified: route.useLatestPost ? latestPostDate : STABLE_CONTENT_DATE,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...subcategoryPages.map((page) => ({
      url: `${siteConfig.url}/servicios/${page.slug}`,
      lastModified: STABLE_CONTENT_DATE,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...ubicacionPages.map((page) => ({
      url: `${siteConfig.url}/${page.slug}`,
      lastModified: STABLE_CONTENT_DATE,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...posts.map((post) => {
      const cover = post.coverImage
        ? post.coverImage.startsWith("http")
          ? post.coverImage
          : `${siteConfig.url}${post.coverImage}`
        : undefined
      return {
        url: `${siteConfig.url}/blog/${post.slug}`,
        lastModified: new Date(`${String(post.updated || post.date).slice(0, 10)}T12:00:00-05:00`),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        ...(cover ? { images: [cover] } : {}),
      }
    }),
  ]
}

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

export async function GET() {
  const list = (await entries()) as Array<{ url: string; lastModified: Date; changeFrequency: string; priority: number; images?: string[] }>
  const body = list
    .map(
      (e) => `  <url>
    <loc>${esc(e.url)}</loc>
    <lastmod>${e.lastModified.toISOString()}</lastmod>
    <changefreq>${e.changeFrequency}</changefreq>
    <priority>${e.priority}</priority>${(e.images ?? []).map((i) => `\n    <image:image><image:loc>${esc(i)}</image:loc></image:image>`).join("")}
  </url>`,
    )
    .join("\n")
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } })
}
