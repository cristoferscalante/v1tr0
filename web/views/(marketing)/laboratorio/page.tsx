import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Compass, Cpu, Globe2, Image as ImageIcon, ShieldCheck, Store, Sparkles } from "lucide-react"
import BackgroundAnimation from "@/components/home/animations/BackgroundAnimation"
import ContactoDirecto from "@/components/global/ContactoDirecto"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Laboratorio V1TR0 · Herramientas, Observatorios y Datos Interactivos",
  description:
    "Explora las herramientas gratuitas, observatorios ambientales y visualizaciones interactivas de datos creadas por el equipo de ingeniería de V1TR0 en Colombia.",
  alternates: { canonical: `${siteConfig.url}/laboratorio` },
  openGraph: {
    title: "Laboratorio V1TR0 · Herramientas y Visualizaciones de Datos",
    description:
      "Proyectos propios de V1TR0: V1TR0 Tools, Colombia en el tiempo, Colombia en venta, Riesgos Climáticos Colombia y Observatorio Ambiental Global 3D.",
    url: `${siteConfig.url}/laboratorio`,
    type: "website",
  },
}

interface EcosystemProject {
  name: string
  url: string
  category: string
  tagline: string
  description: string
  highlights: string[]
  relatedPost?: { href: string; label: string }
  icon: "image" | "globe" | "climate" | "compass"
}

const satelliteProjects: EcosystemProject[] = [
  {
    name: "V1TR0 Tools",
    url: "https://tools.v1tr0.com/",
    category: "Herramienta · Privacidad local",
    tagline: "Procesamiento de imágenes 100 % en tu navegador",
    description:
      "Suite gratuita para comprimir, redimensionar, convertir a WebP y optimizar imágenes directamente en tu dispositivo. Sin servidores externos, sin registro y sin límites.",
    highlights: ["100 % local en navegador", "Optimización WebP para web y tiendas", "Sin subir archivos a la nube"],
    relatedPost: {
      href: "/blog/cuanto-cuesta-una-tienda-virtual-en-colombia",
      label: "Guía de tiendas virtuales",
    },
    icon: "image",
  },
  {
    name: "Riesgos Climáticos Colombia",
    url: "https://indice-riesgo-climatico-colombia.vercel.app/",
    category: "Observatorio · Datos territoriales",
    tagline: "Índice interactivo de riesgos climáticos por territorio",
    description:
      "Visualización geográfica para explorar indicadores de exposición y riesgo climático en Colombia, diseñada para consulta rápida desde escritorio o celular.",
    highlights: ["Mapas interactivos", "Enfoque territorial Colombia", "Datos abiertos y consulta rápida"],
    relatedPost: {
      href: "/blog/iot-para-fincas-cafeteras-humedad-temperatura-alertas",
      label: "IoT y monitoreo climático en fincas",
    },
    icon: "climate",
  },
  {
    name: "Observatorio Ambiental Global",
    url: "https://densidad-forestal-global-2000-2020.vercel.app/",
    category: "Visualización 3D · Medio ambiente",
    tagline: "Globo 3D interactivo de bosques, biodiversidad y clima (2000–2020)",
    description:
      "Experiencia interactiva en globo tridimensional para comparar la evolución de la densidad forestal, indicadores climáticos y biodiversidad país por país.",
    highlights: ["Globo 3D interactivo", "Serie histórica 2000–2020", "Indicadores por país"],
    relatedPost: {
      href: "/blog/desarrollo-web-moderno",
      label: "Ingeniería web y 3D moderno",
    },
    icon: "globe",
  },
  {
    name: "Colombia en el tiempo",
    url: "https://colombia-tiempos.v1tr0.com/",
    category: "Datos culturales · Historia",
    tagline: "Colombia en datos desde 1810 hasta hoy",
    description:
      "Recorrido interactivo por la historia y cultura colombiana: presidentes desde 1810, cine, música, bebidas tradicionales y símbolos patrios en un formato visual explorable.",
    highlights: ["Línea histórica desde 1810", "Cultura, cine y música", "Narrativa interactiva"],
    icon: "compass",
  },
  {
    name: "Colombia en venta",
    url: "https://colombiaenventa.v1tr0.com/",
    category: "Visualización · Datos abiertos",
    tagline: "Exploración visual e interactiva de datos sobre Colombia",
    description:
      "Proyecto interactivo de periodismo y visualización de datos enfocado en hacer legibles cifras económicas y territoriales de Colombia desde el navegador.",
    highlights: ["Visualización de datos", "Interfaz interactiva", "Arquitectura web moderna"],
    icon: "compass",
  },
]

const corePlatforms = [
  {
    name: "V1TR0 POS",
    url: "https://pos.v1tr0.com/",
    badge: "Producto propio · Comercios",
    description:
      "Punto de venta en la nube y sin internet para tiendas, minimercados, ferreterías y comercios en Colombia: inventario con fotos, caja, catálogo por WhatsApp y facturación electrónica DIAN.",
    icon: "pos" as const,
  },
  {
    name: "TecnoCrypter",
    url: "https://tecnocrypter.com/",
    badge: "Producto propio · Ciberseguridad",
    description:
      "Plataforma de privacidad, ciberseguridad y cifrado con herramientas gratuitas en navegador, guías en 4 idiomas y auditoría de seguridad web.",
    icon: "security" as const,
  },
]

function ProjectIcon({ kind }: { kind: EcosystemProject["icon"] }) {
  switch (kind) {
    case "image":
      return <ImageIcon className="h-5 w-5 text-mint" aria-hidden="true" />
    case "globe":
      return <Globe2 className="h-5 w-5 text-mint" aria-hidden="true" />
    case "climate":
      return <Cpu className="h-5 w-5 text-mint" aria-hidden="true" />
    case "compass":
      return <Compass className="h-5 w-5 text-mint" aria-hidden="true" />
  }
}

function laboratorioJsonLd() {
  const graph = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Laboratorio V1TR0",
      description:
        "Herramientas gratuitas, observatorios ambientales y visualizaciones interactivas de datos desarrolladas por V1TR0.",
      url: `${siteConfig.url}/laboratorio`,
      inLanguage: "es-CO",
      isPartOf: {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: satelliteProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          description: project.description,
          url: project.url,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Laboratorio", item: `${siteConfig.url}/laboratorio` },
      ],
    },
  ]
  return JSON.stringify(graph).replace(/</g, "\\u003c")
}

export default function LaboratorioPage() {
  return (
    <>
      <BackgroundAnimation />
      <main className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <header className="max-w-3xl mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-mint/30 bg-[#08A696]/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mint">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Ecosistema &amp; Laboratorio V1TR0
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f2f7f6] leading-tight">
            Herramientas y visualizaciones de datos construidas por <span className="text-mint">V1TR0</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#b9c9c8]">
            Además de desarrollar software a medida, tiendas virtuales y redes IoT para empresas en Colombia, construimos
            herramientas gratuitas y observatorios interactivos abiertos al público para demostrar lo que se puede lograr con
            ingeniería web moderna.
          </p>
        </header>

        {/* 5 Proyectos satélite */}
        <section aria-labelledby="proyectos-satelite">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-3">
            <h2 id="proyectos-satelite" className="text-xl sm:text-2xl font-bold text-[#f2f7f6]">
              Herramientas y observatorios interactivos
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#839695]">
              {satelliteProjects.length} proyectos activos
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {satelliteProjects.map((project) => (
              <article
                key={project.url}
                className="group flex flex-col rounded-2xl border border-white/[0.09] bg-[#141718]/85 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-mint/40"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-mint/20 bg-[#08A696]/10">
                    <ProjectIcon kind={project.icon} />
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8fa1a0]">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#f2f7f6] group-hover:text-mint transition-colors">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5"
                  >
                    {project.name}
                    <ArrowUpRight className="h-4 w-4 text-mint/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </h3>

                <p className="mt-1.5 text-sm font-medium text-mint/90">{project.tagline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#b7c6c5]">{project.description}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11.5px] text-[#9fb1b0]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-mint hover:text-[#66ffea] transition-colors"
                  >
                    Abrir proyecto
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {project.relatedPost && (
                    <Link
                      href={project.relatedPost.href}
                      className="text-xs text-[#8fa1a0] hover:text-[#e5eeed] underline decoration-white/20 underline-offset-4 transition-colors"
                    >
                      {project.relatedPost.label}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Plataformas hermanas del ecosistema */}
        <section className="mt-16" aria-labelledby="plataformas-ecosistema">
          <div className="mb-6 border-b border-white/[0.08] pb-3">
            <h2 id="plataformas-ecosistema" className="text-xl sm:text-2xl font-bold text-[#f2f7f6]">
              Plataformas principales del ecosistema V1TR0
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {corePlatforms.map((platform) => (
              <article
                key={platform.url}
                className="flex flex-col rounded-2xl border border-white/[0.09] bg-[#141718]/85 p-6 backdrop-blur-sm transition-colors hover:border-mint/40"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-mint/25 bg-[#08A696]/15">
                    {platform.icon === "pos" ? (
                      <Store className="h-5 w-5 text-mint" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="h-5 w-5 text-mint" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mint/80">
                      {platform.badge}
                    </p>
                    <h3 className="text-xl font-bold text-[#f2f7f6]">{platform.name}</h3>
                  </div>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[#b7c6c5]">{platform.description}</p>
                <div className="mt-5 pt-4 border-t border-white/[0.07]">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-mint hover:text-[#66ffea] transition-colors"
                  >
                    Visitar {platform.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ContactoDirecto
          className="mt-16"
          interes="desarrollar una herramienta web, mapa interactivo o plataforma de datos similar a las del Laboratorio V1TR0"
          titulo="¿Quieres una herramienta interactiva o dashboard de datos para tu organización?"
          descripcion="Diseñamos visualizaciones territoriales, calculadoras, portales de datos abiertos y plataformas web a medida. Cuéntanos tu idea por Telegram o correo."
        />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: laboratorioJsonLd() }} />
      </main>
    </>
  )
}
