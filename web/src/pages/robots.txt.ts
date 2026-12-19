import { siteConfig } from "@/config/site"

/** Rutas privadas: el panel, la API y la autenticación nunca se indexan. */
const privateRoutes = ["/api/", "/admin", "/checkout", "/login"]

/**
 * Excepciones dentro de `/api/`.
 *
 * La API está cerrada al rastreo salvo la superficie hecha para agentes, que
 * solo lee y cotiza. La regla más específica gana sobre el `Disallow` general,
 * así que basta con nombrarla. Sin esta excepción el catálogo sería inútil:
 * existiría, pero ningún rastreador tendría permiso para mirarlo.
 */
const allowedRoutes = ["/", "/api/agent/"]

/**
 * Rastreadores vetados por completo. Bytespider (ByteDance) rastrea de forma
 * agresiva y en diciembre de 2026 agotó los límites del plan de Vercel.
 * robots.txt es solo una petición: el bloqueo real va en el Firewall de Vercel.
 */
const blockedAgents = ["Bytespider"]

/**
 * Rastreadores de los motores de respuesta, declarados uno por uno.
 *
 * La regla `*` ya los cubriría, pero nombrarlos es deliberado por dos razones:
 *
 *  1. `Google-Extended` no rastrea nada; es la señal que decide si el
 *     contenido puede usarse en Gemini y en las AI Overviews. Sin una regla
 *     propia, un `Disallow` futuro sobre `*` nos sacaría de ahí sin que nadie
 *     se dé cuenta.
 *  2. Varios de estos agentes toman la regla más específica que encuentran y
 *     dejan de leer el resto del archivo. Con un bloque propio, cada uno ve
 *     exactamente el permiso que le corresponde.
 *
 * Aparecer en la respuesta de un asistente exige estar permitido aquí: lo que
 * el rastreador no puede leer, el modelo no puede citar.
 */
const answerEngineAgents = [
  "GPTBot", // OpenAI — entrenamiento
  "OAI-SearchBot", // OpenAI — búsqueda en ChatGPT
  "ChatGPT-User", // OpenAI — navegación a petición del usuario
  "ClaudeBot", // Anthropic — entrenamiento
  "Claude-User", // Anthropic — navegación a petición del usuario
  "Claude-SearchBot", // Anthropic — búsqueda
  "Google-Extended", // Google — Gemini y AI Overviews
  "PerplexityBot", // Perplexity — rastreo
  "Perplexity-User", // Perplexity — asistente
  "Amazonbot",
  "Applebot",
  "Applebot-Extended",
  "meta-externalagent",
  "Meta-ExternalAgent",
  "cohere-ai",
  "YouBot",
  "DuckAssistBot",
  "MistralAI-User",
]

function robots() {
  return {
    rules: [
      { userAgent: "*", allow: allowedRoutes, disallow: privateRoutes },
      ...blockedAgents.map((userAgent) => ({ userAgent, disallow: "/" })),
      ...answerEngineAgents.map((userAgent) => ({
        userAgent,
        allow: allowedRoutes,
        disallow: privateRoutes,
      })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  }
}

export function GET() {
  const cfg = robots()
  const lines: string[] = []
  for (const rule of cfg.rules as Array<{ userAgent: string; allow?: string | string[]; disallow?: string | string[] }>) {
    lines.push(`User-Agent: ${rule.userAgent}`)
    for (const a of [rule.allow ?? []].flat()) lines.push(`Allow: ${a}`)
    for (const d of [rule.disallow ?? []].flat()) lines.push(`Disallow: ${d}`)
    lines.push("")
  }
  lines.push(`Host: ${cfg.host}`, `Sitemap: ${cfg.sitemap}`, "")
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
