import { defineConfig } from "@playwright/test"

// Pruebas de accesibilidad (contraste). Uso:
//   docker compose up -d            (web en http://127.0.0.1)
//   pnpm test:a11y
// Usa el Chrome instalado (channel) para no descargar navegadores.
export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  fullyParallel: true,
  reporter: "list",
  outputDir: process.env.TEMP ? `${process.env.TEMP}/v1tr0-pw` : "/tmp/v1tr0-pw",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://127.0.0.1",
    channel: "chrome",
  },
})
