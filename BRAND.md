# Estándar de marca V1TR0

Fuente única de verdad: `web/styles/design-system/_variables.css` (variables CSS) y
`web/tailwind.config.ts` (clases). **No usar hex sueltos en componentes**: usar el token.
**La web es solo tema oscuro**: `ThemeProvider` fuerza `.dark` y no hay conmutador. Los valores de la columna "Claro" quedan definidos por si se habilita, pero con tantos `text-white`/`text-mint` fijos en los componentes hoy no se ve bien en claro (no auditado como objetivo).
Todo texto debe cumplir **WCAG AA: 4.5:1** (texto normal) o **3:1** (≥24 px, o ≥18.66 px en negrita).

## Color

| Token (Tailwind) | Oscuro (por defecto) | Claro | Uso |
|---|---|---|---|
| `bg-background` | `#0f0f10` | `#faf9f7` | Fondo de página |
| `bg-backgroundSecondary` | `#011c26` | `#f5f4f1` | Secciones alternas |
| `bg-ink` | `#0b1414` | — | Tarjetas sobre fondo oscuro |
| `text-textPrimary` | `#ffffff` (17.6:1) | `#011c26` (16:1) | Títulos y cuerpo |
| `text-textSecondary` | `#e5e5e5` | `#025159` | Cuerpo secundario |
| `text-textMuted` | `#a8a8ab` (8.4:1) | `#4b5563` (7.5:1) | Descripciones, ayudas |
| `text-textSubtle` | `#949496` (6.3:1) | `#5b6470` (5.6:1) | Metadatos, numeración, placeholders. **El mínimo permitido para texto.** |
| `text-accentText` | `#26ffdf` mint | `#066b61` (5.9:1) | Texto de acento y enlaces |
| `text-mint` / `bg-mint` | `#26ffdf` | — | Acento fijo sobre superficies **siempre oscuras** |
| `bg-primarySolid` | `#067a6f` (5.4:1 con blanco) | igual | Relleno de botones/badges con texto blanco |
| `bg-primarySolidHover` | `#05645b` | igual | Hover de lo anterior |
| `bg-primary` | `#08a696` | igual | **Solo decorativo** (barras, puntos, bordes). Con texto blanco da 3.0:1: no usar. |
| `text-danger` / `warning` / `success` / `info` | ver variables | | Estados |

Reglas:
1. **Prohibido** `text-white/NN` con NN < 60 y `text-mint/NN` con NN < 80 para texto. (Sobre `#0f0f10`, blanco al 50 % ya cae a ~5:1 y sobre tarjetas a menos.)
2. **Prohibido** modificadores de opacidad sobre colores `var(--…)` (`text-textMuted/60`): Tailwind no genera esa clase. Usar `textMuted` o `textSubtle`.
3. Texto de acento: `text-accentText` (cambia solo entre temas). Nunca `text-[#08A696]`.
4. Botón relleno con texto blanco: `bg-primarySolid hover:bg-primarySolidHover text-white`.
5. Botón de Telegram: `bg-[#166e94]` (azul de marca oscurecido para llegar a 5.6:1).
6. El decorativo (`aria-hidden`) está exento, pero conviene que no sea ilegible por accidente.

## Tipografía

- Sans: **Bricolage Grotesque** (variable, pesos 200-800). Mono: **JetBrains Mono** (400/500).
- Uso: títulos y UI en sans; etiquetas técnicas, números y eyebrows en mono, en mayúsculas con `tracking-[0.16em]`–`[0.22em]`.
- Pesos: `font-normal` 400 cuerpo · `font-medium` 500 UI/etiquetas · `font-semibold` 600 subtítulos y botones · `font-bold` 700 títulos de sección · `font-extrabold` 800 solo titulares de héroe.
- Escala (rem): xs .75 · sm .875 · base 1 · lg 1.125 · xl 1.25 · 2xl 1.5 · 3xl 1.875 · 4xl 2.25 · 5xl 3 · 6xl 3.75 · 7xl 4.5.
- **Tamaño mínimo de texto legible: 12 px** (`text-xs`). Los `text-[10px]`/`[11px]` solo en eyebrows en mayúscula y mono, siempre con `textSubtle` o más claro.
- Interlineado: títulos `leading-tight` (1.25), cuerpo `leading-normal` (1.5), lectura larga `leading-relaxed` (1.75). Largo de línea de lectura ≤ 70 caracteres.

## Espaciado y forma

- Escala base de 4 px (tokens `xs` 4 · `sm` 8 · `md` 16 · `lg` 24 · `xl` 32 · `2xl` 48 · `3xl` 64 · `4xl` 96 · `5xl` 128). Preferir estos pasos; evitar valores arbitrarios (`p-[13px]`).
- Radios: `rounded-lg` 12 px controles · `rounded-2xl` 24 px tarjetas · `rounded-full` chips/botones de píldora.
- Objetivo táctil mínimo 44×44 px en móvil.
- Foco visible siempre: anillo `ring` (mint en oscuro, `primarySolid` en claro). No quitar `outline` sin reemplazo.

## Cómo verificar

`web/scripts/audit-contrast.js` recorre el DOM y lista los textos bajo AA (ratio WCAG real, con opacidad y fondos compuestos). Se pega en la consola de cualquier página tras hacer scroll para activar las animaciones. Ignorar: textos con `background-clip:text` (degradados), el cursor `|` del tipeo y elementos a mitad de animación.

## Guardarraíles automáticos (instalados)

Desde `web/`:

- `pnpm lint`: ESLint + `eslint-plugin-tailwindcss` (`eslint.config.mjs`). Avisa de `text-white/<60`, `text-mint/<80`, hex sueltos como color de texto, `text-gray-400/500`, opacidad sobre colores `var(--…)` y clases en conflicto.
- `pnpm test:a11y`: Playwright + `@axe-core/playwright` (`e2e/contraste.spec.ts`). Audita el contraste AA real de 17 rutas con el sitio levantado (`docker compose up -d`, por defecto `http://127.0.0.1`; cambiar con `E2E_BASE_URL`). Usa el Chrome instalado: no descarga navegadores. Ignora los elementos `aria-hidden` (decorativos).
- `class-variance-authority`, `clsx` y `tailwind-merge` ya estaban: definir variantes de botón/badge con `cva` y componer con `cn()`, en vez de repetir cadenas de clases.

Antes de desplegar: `pnpm lint && pnpm test:a11y`.
