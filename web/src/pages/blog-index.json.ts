import { getAllPostsMetadata } from "@/lib/mdx"

// Catálogo de blogs para el carrusel 3D del home: solo título, portada y slug. Se genera en el build.
export async function GET() {
  const posts = await getAllPostsMetadata()
  const catalog = posts.filter((p) => p.coverImage).map((p) => ({ title: p.title, coverImage: p.coverImage, slug: p.slug }))
  return new Response(JSON.stringify({ posts: catalog }), { headers: { "Content-Type": "application/json; charset=utf-8" } })
}
