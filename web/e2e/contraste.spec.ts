import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

// Contraste WCAG AA (4.5:1 texto normal, 3:1 grande) en las rutas públicas.
const rutas = [
  "/", "/about", "/servicios", "/tienda", "/tienda/hardware-v1tr0-pro", "/portfolio",
  "/laboratorio", "/contratar-software", "/cobertura", "/hardware-iot", "/blog",
  "/terminos", "/privacidad", "/cookies", "/login",
  "/desarrollo-de-software-pitalito",
]

for (const ruta of rutas) {
  test(`contraste AA ${ruta}`, async ({ page }) => {
    // Sin animaciones: axe mide el color final, no el fundido a medias.
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto(ruta, { waitUntil: "networkidle" })
    // Recorre la página para activar lo que aparece al hacer scroll.
    const alto = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < alto; y += 600) {
      await page.evaluate((v) => window.scrollTo(0, v), y)
      await page.waitForTimeout(60)
    }
    await page.waitForTimeout(800)
    const r = await new AxeBuilder({ page }).exclude("[aria-hidden=\"true\"]").withRules(["color-contrast"]).analyze()
    const fallos = r.violations.flatMap((v) =>
      v.nodes.map((n) => `${n.target.join(" ")} → ${n.any[0]?.message ?? ""}`),
    )
    expect(fallos, fallos.slice(0, 8).join("\n")).toEqual([])
  })
}
