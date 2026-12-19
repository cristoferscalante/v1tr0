// Guardarraíles del estándar de marca (ver ../BRAND.md).
import tseslint from "typescript-eslint"
import tailwind from "eslint-plugin-tailwindcss"
import path from "node:path"
import { fileURLToPath } from "node:url"

const aqui = path.dirname(fileURLToPath(import.meta.url))

// Cualquier cadena/plantilla que contenga estas clases rompe el estándar.
const prohibidas = [
  [/\btext-white\/(?:[0-5]?\d)\b/, "text-white con opacidad < 60 no cumple contraste AA: usa text-textSubtle (BRAND.md)"],
  [/\btext-mint\/(?:[0-7]?\d)\b/, "text-mint con opacidad < 80 no cumple contraste AA: usa text-mint o text-accentText"],
  [/\btext-\[#(?:08A696|26FFDF|0b1414)\]/i, "Hex suelto como color de texto: usa text-accentText / text-mint (BRAND.md)"],
  [/\btext-(?:textMuted|textSecondary|textSubtle|textPrimary)\/\d+/, "Tailwind no genera opacidad sobre colores var(--…): quita el /NN"],
  [/\btext-gray-[45]00\b/, "text-gray-400/500 no es un token de marca: usa text-textMuted o text-textSubtle"],
]
const selector = (kind) =>
  prohibidas.map(([re, message]) => ({
    selector: `${kind}[value=${String(re)}]`,
    message,
  }))

export default [
  { ignores: ["dist/**", ".astro/**", "node_modules/**", "public/**", "scripts/**", "e2e/**"] },
  ...tseslint.configs.base ? [{ files: ["**/*.{ts,tsx}"], languageOptions: { parser: tseslint.parser } }] : [],
  {
    // Reglas vacías para que los "eslint-disable" heredados de Next no den error de regla inexistente.
    plugins: {
      "@next/next": { rules: { "no-img-element": { create: () => ({}) } } },
      "react-hooks": { rules: { "exhaustive-deps": { create: () => ({}) } } },
      "@typescript-eslint": tseslint.plugin,
    },
    linterOptions: { reportUnusedDisableDirectives: "off" },
  },
  ...tailwind.configs["flat/recommended"],
  {
    files: ["**/*.{ts,tsx}"],
    settings: { tailwindcss: { config: path.join(aqui, "tailwind.config.ts"), callees: ["cn", "clsx", "cva", "twMerge"] } },
    rules: {
      "tailwindcss/classnames-order": "off", // ruido sin valor para el estándar
      "tailwindcss/no-custom-classname": "off", // muchas clases propias (shop-btn, intro-word…)
      "tailwindcss/no-contradicting-classname": "warn",
      "tailwindcss/no-unnecessary-arbitrary-value": "off",
      "tailwindcss/enforces-negative-arbitrary-values": "off",
      "tailwindcss/migration-from-tailwind-2": "off",
      "tailwindcss/enforces-shorthand": "off",
      "no-restricted-syntax": [
        "warn",
        ...selector("Literal"),
        ...selector("TemplateElement"),
      ],
    },
  },
]
