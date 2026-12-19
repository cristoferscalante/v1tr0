// Genera src/routes.generated.ts a partir de src/routes/**/route.ts (convención de carpetas de Next).
import { readdirSync, statSync, writeFileSync } from "node:fs"
import { join, relative, sep } from "node:path"

const root = new URL("../src/routes", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")
const found = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full)
    else if (name === "route.ts") found.push(relative(root, dir).split(sep))
  }
}
walk(root)

const toPath = (segs) =>
  "/api/" + segs.map((s) => (s.startsWith("[") ? ":" + s.slice(1, -1) : s)).join("/")
const rank = (segs) => segs.map((s) => (s.startsWith("[") ? "1" : "0")).join("")

found.sort((a, b) => (rank(a) < rank(b) ? -1 : rank(a) > rank(b) ? 1 : toPath(a).localeCompare(toPath(b))))

const lines = [
  "// ARCHIVO GENERADO por scripts/gen-routes.mjs — no editar a mano.",
  'import type { RouteModule } from "./mount"',
  "",
]
found.forEach((segs, i) => lines.push(`import * as r${i} from "./routes/${segs.join("/")}/route"`))
lines.push("", "export const routes: Array<{ path: string; mod: RouteModule }> = [")
found.forEach((segs, i) => lines.push(`  { path: "${toPath(segs)}", mod: r${i} as unknown as RouteModule },`))
lines.push("]", "")
writeFileSync(new URL("../src/routes.generated.ts", import.meta.url), lines.join("\n"))
console.log(`routes.generated.ts: ${found.length} rutas`)
