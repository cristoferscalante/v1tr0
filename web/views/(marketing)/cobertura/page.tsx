import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight, MapPin, ShieldCheck, ShoppingCart } from "lucide-react"

import { JsonLd } from "@/components/global/JsonLd"
import { ubicacionPages } from "@/lib/data/ubicaciones"
import { ORGANIZATION_ID } from "@/lib/seo/site-graph"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Cobertura en Colombia | Desarrollo de Software, POS y Seguridad",
  description:
    "Empresa de desarrollo de software con sede en Pitalito, Huila y cobertura en todo el sur de Colombia (Neiva, Garzón, La Plata, Florencia, Popayán, Mocoa, Pasto, Ibagué) y capitales (Bogotá, Medellín, Cali, Barranquilla, Bucaramanga, Cartagena, Pereira).",
  alternates: { canonical: `${siteConfig.url}/cobertura` },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${siteConfig.url}/cobertura`,
    siteName: siteConfig.name,
    title: "Cobertura de V1TR0 en el Sur de Colombia y Capitales",
    description:
      "Programadores y desarrollo de software a medida, V1TR0 POS DIAN y ciberseguridad TecnoCrypter para empresas, instituciones, pymes e independientes en toda Colombia.",
  },
}

const accentText = "text-accentText"

const grupos = [
  {
    id: "sede",
    eyebrow: "Sede principal",
    titulo: "Pitalito y departamento del Huila",
    descripcion: "Atención presencial directa desde nuestra sede en Pitalito y cobertura en los 37 municipios del Huila.",
    items: ubicacionPages.filter((p) => p.zona === "sede"),
  },
  {
    id: "sur-colombia",
    eyebrow: "Región sur",
    titulo: "Ciudades y municipios del Sur de Colombia",
    descripcion: "Corredores del Huila, Caquetá, Cauca, Putumayo, Nariño y Tolima con acompañamiento híbrido y presencial.",
    items: ubicacionPages.filter((p) => p.zona === "sur-colombia"),
  },
  {
    id: "capitales",
    eyebrow: "Principales capitales",
    titulo: "Capitales más importantes de Colombia",
    descripcion: "Entregas quincenales, alcance cerrado y trato directo con ingenieros para las principales áreas metropolitanas.",
    items: ubicacionPages.filter((p) => p.zona === "capitales"),
  },
  {
    id: "nacional",
    eyebrow: "Alcance país",
    titulo: "Cobertura nacional en Colombia",
    descripcion: "Empresas grandes y pequeñas, instituciones públicas y privadas e independientes en cualquier municipio de Colombia.",
    items: ubicacionPages.filter((p) => p.zona === "nacional"),
  },
]

export default function CoberturaPage() {
  const url = `${siteConfig.url}/cobertura`
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Cobertura de desarrollo de software, POS y ciberseguridad en Colombia",
        description: metadata.description,
        inLanguage: "es-CO",
        about: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "ItemList",
        itemListElement: ubicacionPages.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: p.seo.title,
          url: `${siteConfig.url}/${p.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Cobertura en Colombia", item: url },
        ],
      },
    ],
  }

  return (
    <main className="min-h-screen bg-background text-textPrimary">
      <JsonLd data={jsonLd} />

      <section className="mx-auto w-full max-w-6xl px-5 pb-10 pt-28 md:px-8 md:pb-14 md:pt-36">
        <p className="flex items-center gap-2 text-sm text-textMuted">
          <MapPin className={`h-4 w-4 ${accentText}`} aria-hidden="true" />
          <span>Pitalito, Huila · Sur de Colombia · Cobertura Nacional</span>
        </p>

        <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight text-textPrimary md:text-5xl">
          Desarrollo de software, sistema POS y ciberseguridad en toda Colombia
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-textMuted md:text-lg">
          Desde nuestra sede en Pitalito (Huila) atendemos empresas grandes y pequeñas, instituciones educativas y de salud,
          comercios e independientes en todo el sur de Colombia y las principales capitales del país —tanto en sistemas sencillos
          como en plataformas complejas a medida.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <a
            href="https://pos.v1tr0.com/cobertura/"
            target="_blank"
            rel="noopener noreferrer"
            className="shop-panel group flex items-start gap-4 p-6 transition-colors hover:border-[#08A696]/50 dark:hover:border-mint/40"
          >
            <ShoppingCart className={`mt-1 h-5 w-5 shrink-0 ${accentText}`} aria-hidden="true" />
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-textPrimary">
                V1TR0 POS por ciudad (Facturación DIAN)
                <ChevronRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${accentText}`} />
              </h2>
              <p className="mt-1.5 text-sm text-textMuted">
                Punto de venta en celular o computador, con modo sin internet, inventario y facturación DIAN para negocios en toda Colombia.
              </p>
            </div>
          </a>

          <a
            href="https://tecnocrypter.com/ciberseguridad"
            target="_blank"
            rel="noopener noreferrer"
            className="shop-panel group flex items-start gap-4 p-6 transition-colors hover:border-[#08A696]/50 dark:hover:border-mint/40"
          >
            <ShieldCheck className={`mt-1 h-5 w-5 shrink-0 ${accentText}`} aria-hidden="true" />
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-textPrimary">
                TecnoCrypter — Ciberseguridad por ciudad
                <ChevronRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${accentText}`} />
              </h2>
              <p className="mt-1.5 text-sm text-textMuted">
                Auditorías web con IA, monitoreo semanal de dominios y defensa antifraude para empresas e instituciones colombianas.
              </p>
            </div>
          </a>
        </div>
      </section>

      {grupos.map((grupo) => (
        <section key={grupo.id} className="mx-auto w-full max-w-6xl px-5 pb-14 md:px-8 md:pb-18">
          <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${accentText}`}>{grupo.eyebrow}</span>
          <h2 className="mt-2 text-2xl font-bold text-textPrimary md:text-3xl">{grupo.titulo}</h2>
          <p className="mt-2 max-w-2xl text-sm text-textMuted md:text-base">{grupo.descripcion}</p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {grupo.items.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="shop-panel group flex flex-col justify-between p-6 transition-colors hover:border-[#08A696]/50 dark:hover:border-mint/40"
              >
                <div>
                  <p className="text-xs font-medium text-textMuted">
                    {page.region && page.region !== page.lugar ? `${page.lugar}, ${page.region}` : page.lugar}
                  </p>
                  <h3 className="mt-1.5 flex items-center gap-2 text-base font-semibold text-textPrimary">
                    Software en {page.lugar}
                    <ChevronRight className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${accentText}`} />
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-textMuted line-clamp-3">{page.seo.description}</p>
                </div>
                {page.municipiosCercanos && page.municipiosCercanos.length > 0 && (
                  <p className="mt-4 text-[11px] text-textMuted">
                    Incluye: {page.municipiosCercanos.slice(0, 5).join(", ")}
                    {page.municipiosCercanos.length > 5 ? " y más." : "."}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
