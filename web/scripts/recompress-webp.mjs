// Recomprime WebP > 200 KB (máx. 1600 px, calidad 78) y conserva el resultado solo si pesa menos.
import sharp from "sharp"
import fs from "node:fs"
import path from "node:path"
const walk = (d, o = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p, o) : o.push(p) } return o }
let a = 0, b = 0, n = 0
for (const f of walk(path.resolve(import.meta.dirname, "..", "public")).filter((f) => f.endsWith(".webp"))) {
  const s = fs.statSync(f).size
  if (s < 200_000) continue
  const buf = await sharp(fs.readFileSync(f), { animated: true }).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toBuffer()
  if (buf.length < s * 0.9) { fs.writeFileSync(f, buf); a += s; b += buf.length; n++ }
}
console.log(`${n} WebP: ${(a / 1e6).toFixed(1)} MB → ${(b / 1e6).toFixed(1)} MB`)
