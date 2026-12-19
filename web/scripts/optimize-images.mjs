// Convierte PNG/JPG de public/ a WebP (máx. 1600 px de ancho) y reescribe las referencias.
// Uso: node scripts/optimize-images.mjs
import sharp from "sharp"
import fs from "node:fs"
import path from "node:path"

const raiz = path.resolve(import.meta.dirname, "..")
const pub = path.join(raiz, "public")
const EXCLUIR = [/[\\/]email[\\/]/, /icon-/, /favicon/, /apple-touch/, /[\\/]logos[\\/]/, /og-/]
const buscar = []
const ref = [path.join(raiz, "components"), path.join(raiz, "views"), path.join(raiz, "shells"), path.join(raiz, "src"),
  path.join(raiz, "lib"), path.join(raiz, "config"), path.join(raiz, "content"), path.join(raiz, "hooks"), path.join(raiz, "data"),
  path.join(raiz, "..", "api", "src")]

const walk = (d, out = []) => {
  for (const e of fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }) : []) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) { if (e.name !== "node_modules") walk(p, out) } else out.push(p)
  }
  return out
}

const imgs = walk(pub).filter((f) => /\.(png|jpe?g)$/i.test(f) && !EXCLUIR.some((r) => r.test(f)))
const mapa = new Map()
let antes = 0, despues = 0
for (const f of imgs) {
  const destino = f.replace(/\.(png|jpe?g)$/i, ".webp")
  const buf = await sharp(f).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toBuffer()
  antes += fs.statSync(f).size
  despues += buf.length
  fs.writeFileSync(destino, buf)
  fs.unlinkSync(f)
  mapa.set(path.basename(f), path.basename(destino))
}
console.log(`${imgs.length} imágenes: ${(antes / 1e6).toFixed(1)} MB → ${(despues / 1e6).toFixed(1)} MB`)

let tocados = 0
for (const d of ref) for (const f of walk(d)) {
  if (!/\.(tsx?|astro|mdx?|json|ts|css)$/.test(f)) continue
  let s = fs.readFileSync(f, "utf8"), o = s
  for (const [a, b] of mapa) s = s.split(a).join(b)
  if (s !== o) { fs.writeFileSync(f, s); tocados++ }
}
console.log(`${tocados} archivos actualizados`)
