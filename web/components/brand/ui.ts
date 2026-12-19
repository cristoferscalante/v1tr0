/**
 * Piezas visuales compartidas con el home (asistente de la casa V1TR0): tarjeta oscura "ink",
 * etiquetas mono en mayúsculas, botones de píldora y acento mint. Ver BRAND.md.
 */
export const tarjeta = "border border-white/[0.07] bg-ink/85 backdrop-blur-sm"

export const eyebrow = "font-mono text-xs uppercase tracking-[0.18em] text-mint"

export const etiqueta = "mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-textSubtle"

export const campo =
  "w-full rounded-xl border border-white/[0.07] bg-black/30 px-3 py-2.5 text-sm text-textPrimary placeholder:text-textSubtle transition-colors duration-300 focus:border-mint/50 focus:outline-none focus-visible:ring-1 focus-visible:ring-mint/40 disabled:opacity-50"

/** Botón de contorno (acción secundaria). */
export const botonPildora =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-textPrimary transition-colors duration-300 hover:border-mint/50 hover:text-mint focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-mint/50 disabled:cursor-not-allowed disabled:opacity-40"

/** Botón principal: relleno mint con texto oscuro (14:1). */
export const botonPrimario =
  "inline-flex items-center justify-center gap-2 rounded-full bg-mint px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#04201c] transition-[filter,box-shadow] duration-300 hover:brightness-110 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint/60 disabled:cursor-not-allowed disabled:opacity-40"

export const chip = (activo: boolean) =>
  `rounded-full border px-3 py-1 text-xs transition-colors duration-300 ${
    activo
      ? "border-mint/50 bg-[#0d3b3b]/85 text-mint"
      : "border-white/[0.07] bg-ink/85 text-textMuted hover:border-mint/40 hover:text-mint"
  }`

export const cop = (n: number | string | null | undefined) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(Number(n ?? 0))
