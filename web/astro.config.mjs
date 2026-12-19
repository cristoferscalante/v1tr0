import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import { fileURLToPath } from "node:url"

const r = (p) => fileURLToPath(new URL(p, import.meta.url))

// El código de componentes viene de Next: estos alias los reemplazan por
// adaptadores mínimos (shims/) para no tocar los ~200 componentes.
export default defineConfig({
  site: "https://v1tr0.com",
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react()],
  vite: {
    resolve: {
      alias: [
        { find: /^next$/, replacement: r("./shims/next.ts") },
        { find: /^next\/link$/, replacement: r("./shims/next-link.tsx") },
        { find: /^next\/image$/, replacement: r("./shims/next-image.tsx") },
        { find: /^next\/navigation$/, replacement: r("./shims/next-navigation.tsx") },
        { find: /^next\/dynamic$/, replacement: r("./shims/next-dynamic.tsx") },
        { find: /^next-auth\/react$/, replacement: r("./shims/next-auth-react.tsx") },
        { find: /^@\//, replacement: r("./") + "/" },
      ],
    },
    define: {
      // Variables que el código de Next leía de process.env en el navegador.
      "process.env.NEXT_PUBLIC_SITE_URL": JSON.stringify(process.env.PUBLIC_SITE_URL ?? "https://v1tr0.com"),
      "process.env.NEXT_PUBLIC_GA_ID": JSON.stringify(process.env.PUBLIC_GA_ID ?? ""),
      "process.env.NEXT_PUBLIC_FB_PIXEL_ID": JSON.stringify(process.env.PUBLIC_FB_PIXEL_ID ?? ""),
    },
    server: { proxy: { "/api": process.env.API_URL ?? "http://localhost:8000" } },
  },
})
