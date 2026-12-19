import BlogCard from "@/components/blog/BlogCard"
import type { PostMetadata } from "@/lib/mdx"
import type { Metadata } from "next"
import { BookOpenIcon } from "@/lib/icons"
import BackgroundAnimation from "@/components/home/animations/BackgroundAnimation"

export const metadata: Metadata = {
  title: "Blog de Desarrollo de Software, E-commerce e IoT en Colombia",
  description:
    "Guías técnicas y de negocio sobre desarrollo de software a medida, tiendas virtuales, pasarelas de pago, SEO local e IoT en Pitalito, el Huila y toda Colombia.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog de Desarrollo de Software, E-commerce e IoT | V1TR0",
    description:
      "Artículos prácticos para gerentes y empresas en Pitalito, el Huila y Colombia: costos de software, pasarelas PSE/Wompi/Bre-B, automatización e IoT.",
    url: "https://v1tr0.com/blog",
    type: "website",
  },
}

// Componente para mostrar los posts
function PostsList({ posts }: { posts: PostMetadata[] }) {
  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-textMuted">No hay artículos disponibles en este momento.</p>
      </div>
    )
  }

  // posts.length > 0 ya se comprobó arriba
  const [destacado, ...resto] = posts as [(typeof posts)[number], ...typeof posts]

  return (
    <>
      {/* El artículo más reciente, grande y con la imagen completa */}
      <div className="mb-10">
        <BlogCard post={{ meta: destacado }} featured priority />
      </div>
      <div id="posts-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
        {resto.map((post) => (
          <div key={post.slug} className="h-full">
            <BlogCard post={{ meta: post }} />
          </div>
        ))}
      </div>
    </>
  )
}

export default function BlogPage({ posts }: { posts: PostMetadata[] }) {
  return (
    <>
      <BackgroundAnimation />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-16 md:py-32">
        <header className="mb-16 text-center">
          <div className="inline-flex items-center justify-center p-2 bg-custom-2/20 rounded-full mb-4">
            <BookOpenIcon className="w-6 h-6 text-highlight" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-lg text-textMuted max-w-2xl mx-auto">
            Explora todos nuestros artículos sobre desarrollo web, tecnología y más. Optimizados para SEO y escritos con
            las mejores prácticas.
          </p>
        </header>

        <PostsList posts={posts} />
      </div>
    </>
  )
}
