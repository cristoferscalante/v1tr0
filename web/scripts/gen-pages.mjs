// Genera src/pages/*.astro y src/islands/*.tsx para las páginas estáticas migradas desde Next.
// Las rutas dinámicas (blog, tags, servicios, ubicaciones, tienda, detalle de paneles) se escriben a mano.
import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"

const root = new URL("../", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")

// [ruta, vista, grupo, opciones]
//  grupo: marketing | admin | client | plain
//  mount: load (SSR + hidrata) | only (solo navegador; paneles con sesión)
//  metaFrom: módulo del que sale `metadata` si no es la propia página
const pages = [
  ["/", "(marketing)/page", "marketing"],
  ["/about", "(marketing)/about/page", "marketing"],
  ["/cobertura", "(marketing)/cobertura/page", "marketing"],
  ["/contratar-software", "(marketing)/contratar-software/page", "marketing"],
  ["/cookies", "(marketing)/cookies/page", "marketing"],
  ["/hardware-iot", "(marketing)/hardware-iot/page", "marketing"],
  ["/laboratorio", "(marketing)/laboratorio/page", "marketing"],
  ["/privacidad", "(marketing)/privacidad/page", "marketing"],
  ["/terminos", "(marketing)/terminos/page", "marketing"],
  ["/portfolio", "(marketing)/portfolio/page", "marketing", { metaFrom: "(marketing)/portfolio/layout" }],
  ["/servicios", "(marketing)/servicios/page", "marketing", { metaFrom: "(marketing)/servicios/layout" }],
  ["/tienda", "(marketing)/tienda/page", "marketing", { metaFrom: "(marketing)/tienda/layout" }],
  ["/servicios-referentes/dev", "(marketing)/servicios-referentes/dev/page", "marketing"],
  ["/servicios-referentes/new", "(marketing)/servicios-referentes/new/page", "marketing"],
  ["/servicios-referentes/pm", "(marketing)/servicios-referentes/pm/page", "marketing"],

  ["/login", "(auth)/login/page", "plain", { private: true }],
  ["/admin", "admin-tienda/page", "plain", { private: true, only: true }],
  ["/checkout/confirmacion", "checkout/confirmacion/page", "plain", { private: true }],


]

const write = (rel, content) => {
  const full = join(root, rel)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, content)
}

for (const [route, view, group, opts = {}] of pages) {
  const name = route === "/" ? "home" : route.slice(1).replace(/\//g, "-")
  write(
    `src/islands/${name}.tsx`,
    `import Page from "@/views/${view}"\nimport { island } from "@/shells/${group}"\n\nexport default island(Page)\n`,
  )
  const metaMod = opts.metaFrom ?? view
  const file = route === "/" ? "src/pages/index.astro" : `src/pages${route}.astro`
  const depth = file.split("/").length - 2
  write(
    file,
    `---
// GENERADO por scripts/gen-pages.mjs — no editar a mano.
import Base from "@/src/layouts/Base.astro"
import Island from "@/src/islands/${name}.tsx"
import * as metaMod from "@/views/${metaMod}"

const meta = (metaMod as { metadata?: Record<string, unknown> }).metadata ?? {}
---
<Base meta={meta} path="${route}"${opts.private ? " noindex" : ""}>
  <Island ${opts.only ? 'client:only="react"' : "client:load"} path="${route}" />
</Base>
`,
  )
}
console.log(`${pages.length} páginas generadas`)
