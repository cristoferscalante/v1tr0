import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import TableOfContents from "@/components/blog/TableOfContents"
import PostHeader from "@/components/blog/PostHeader"
import ReadingProgressBar from "@/components/blog/ReadingProgressBar"
import { getPostBySlug, getAllPostSlugs, type PostMetadata } from "@/lib/mdx"
import { ArrowLeft, ChevronDown } from "lucide-react"
import Link from "next/link"
import BackgroundAnimation from "@/components/home/animations/BackgroundAnimation"
import { MDXContent } from "@/components/blog/MDXContent"
import { siteConfig } from "@/config/site"
import ContactoDirecto from "@/components/global/ContactoDirecto"

/** Fecha YYYY-MM-DD a ISO con la zona de Colombia. */
const isoDate = (d: string) => new Date(/T/.test(d) ? d : `${d}T12:00:00-05:00`).toISOString()

/** Datos estructurados del artículo: BlogPosting + migas + FAQPage (si hay preguntas). */
function postJsonLd(meta: PostMetadata) {
  const url = `${siteConfig.url}/blog/${meta.slug}`
  const image = meta.coverImage.startsWith("http") ? meta.coverImage : `${siteConfig.url}${meta.coverImage}`
  const publisher = {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: `${siteConfig.url}/imagenes/logos/v1tr0-logo.svg` },
  }
  const graph: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: meta.title,
      description: meta.excerpt,
      image: [image],
      datePublished: isoDate(meta.date),
      dateModified: isoDate(meta.updated || meta.date),
      inLanguage: "es-CO",
      mainEntityOfPage: url,
      author: { "@type": "Person", name: meta.author },
      publisher,
      keywords: meta.tags?.join(", "),
      ...(meta.category && { articleSection: meta.category }),
      ...(meta.resumen && { abstract: meta.resumen }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
        { "@type": "ListItem", position: 3, name: meta.title, item: url },
      ],
    },
  ]
  if (meta.faqs?.length) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: meta.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    })
  }
  return JSON.stringify(graph).replace(/</g, "\\u003c")
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { slug } = await props.params

  try {
    const post = await getPostBySlug(slug)
    if (!post) {
      return {
        title: "Post no encontrado",
        description: "El artículo que buscas no existe",
      }
    }
    return {
      title: post.meta.title,
      description: post.meta.excerpt,
      alternates: { canonical: `${siteConfig.url}/blog/${slug}` },
      openGraph: {
        title: post.meta.title,
        description: post.meta.excerpt,
        type: "article",
        publishedTime: post.meta.date,
        authors: [post.meta.author],
        images: [
          {
            url: post.meta.coverImage,
            width: 1200,
            height: 630,
            alt: post.meta.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: post.meta.title,
        description: post.meta.excerpt,
        images: [post.meta.coverImage],
      },
    }
  } catch (error) {
    console.error("Error generating metadata:", error)
    return {
      title: "Error",
      description: "Ocurrió un error al cargar el artículo",
    }
  }
}

export async function generateStaticParams() {
  const posts = await getAllPostSlugs()
  return posts.map(({ slug }) => ({
    slug,
  }))
}

// Componente para el contenido del post
async function PostContent({ slug }: { slug: string }) {
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const headerProps = {
    title: post.meta.title,
    date: post.meta.date,
    author: post.meta.author,
    coverImage: post.meta.coverImage,
    readingTime: post.meta.readingTime || "",
    ...(post.meta.tags && { tags: post.meta.tags }),
  }

  const hasToc = post.headings.some((h) => h.level >= 2 && h.level <= 3)
  // Evita duplicar la sección de FAQs si el cuerpo MDX ya incluye "## Preguntas frecuentes"
  const hasFaqInBody = /^##\s+preguntas\s+frecuentes/im.test(post.content)
  const showFaqSection = Boolean(post.meta.faqs && post.meta.faqs.length > 0 && !hasFaqInBody)

  return (
    <article className="max-w-5xl mx-auto">
      <PostHeader {...headerProps} />

      <div
        className={`mt-10 grid grid-cols-1 gap-8 lg:gap-12 items-start ${
          hasToc ? "lg:grid-cols-[minmax(0,1fr)_272px]" : ""
        }`}
      >
        {hasToc && (
          <aside className="order-1 lg:order-2 lg:sticky lg:top-28">
            <TableOfContents headings={post.headings} />
          </aside>
        )}

        <div className="order-2 lg:order-1 min-w-0">
          {post.meta.resumen && (
            <aside
              aria-label="Respuesta corta"
              className="mb-10 rounded-xl border border-white/[0.09] border-l-2 border-l-[#26FFDF] bg-[#141718]/90 p-5 sm:p-6 backdrop-blur-sm shadow-lg shadow-black/20"
            >
              <p className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#26FFDF]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#26FFDF]" aria-hidden="true" />
                Respuesta corta
              </p>
              <p className="m-0 text-[1.02rem] leading-[1.75] text-[#e5eeed]">{post.meta.resumen}</p>
            </aside>
          )}

          <MDXContent content={post.content} />

          {showFaqSection && post.meta.faqs && (
            <section className="mt-14 pt-8 border-t border-white/[0.08]" aria-labelledby="preguntas-frecuentes">
              <h2
                id="preguntas-frecuentes"
                className="mb-5 text-2xl font-bold tracking-tight text-[#f2f7f6] scroll-mt-28"
              >
                Preguntas frecuentes
              </h2>
              <div className="space-y-3">
                {post.meta.faqs.map((f) => (
                  <details
                    key={f.q}
                    className="group rounded-xl border border-white/[0.08] bg-[#141718]/80 transition-colors hover:border-[#26FFDF]/30 open:border-[#26FFDF]/35 open:bg-[#171b1d]"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-[#eef5f4] [&::-webkit-details-marker]:hidden">
                      <span>{f.q}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-[#8fa1a0] transition-transform duration-200 group-open:rotate-180 group-open:text-[#26FFDF]"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="border-t border-white/[0.06] px-5 pb-5 pt-3.5">
                      <p className="m-0 text-[0.98rem] leading-[1.75] text-[#c5d1d0]">{f.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <ContactoDirecto
        className="mt-16"
        interes={`lo que leí en el artículo «${post.meta.title}»`}
        titulo="¿Quieres aplicarlo en tu empresa?"
        descripcion="Cuéntanos tu caso por Telegram (el mensaje ya va escrito) o por correo, y te decimos cómo lo haríamos y cuánto costaría."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: postJsonLd(post.meta) }} />
    </article>
  )
}

// Componente de carga para usar con Suspense
function PostLoading() {
  return (
    <div className="max-w-5xl mx-auto animate-pulse">
      <div className="mb-12">
        <div className="flex gap-2 mb-6">
          <div className="h-7 w-20 bg-white/10 rounded-full"></div>
          <div className="h-7 w-24 bg-white/10 rounded-full"></div>
        </div>
        <div className="h-12 bg-white/10 rounded-lg w-3/4 mb-6"></div>
        <div className="flex gap-6 mb-8">
          <div className="h-4 w-32 bg-white/10 rounded"></div>
          <div className="h-4 w-24 bg-white/10 rounded"></div>
          <div className="h-4 w-28 bg-white/10 rounded"></div>
        </div>
        <div className="aspect-[1200/630] w-full bg-white/10 rounded-2xl mb-4"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_272px] gap-12">
        <div className="space-y-4">
          <div className="h-28 bg-white/10 rounded-xl mb-8"></div>
          <div className="h-5 bg-white/10 rounded w-full"></div>
          <div className="h-5 bg-white/10 rounded w-5/6"></div>
          <div className="h-5 bg-white/10 rounded w-4/5"></div>
          <div className="h-5 bg-white/10 rounded w-3/4"></div>
        </div>
        <div className="hidden lg:block">
          <div className="h-64 bg-white/10 rounded-xl"></div>
        </div>
      </div>
    </div>
  )
}

export default async function PostPage(props: PageProps) {
  const { slug } = await props.params

  return (
    <>
      <ReadingProgressBar />
      <BackgroundAnimation />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-16 md:py-28">
        <div className="max-w-5xl mx-auto mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-[#8fa1a0] hover:text-[#26FFDF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al blog
          </Link>
        </div>

        <Suspense fallback={<PostLoading />}>
          <PostContent slug={slug} />
        </Suspense>
      </div>
    </>
  )
}
