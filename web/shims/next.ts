/** Tipos de `next` que las páginas migradas aún importan (solo `import type`). */
export interface Metadata {
  title?: string | { default?: string; absolute?: string; template?: string }
  description?: string
  keywords?: string | string[]
  alternates?: { canonical?: string; types?: Record<string, string> }
  openGraph?: Record<string, any>
  twitter?: Record<string, any>
  robots?: any
  other?: Record<string, string | number>
  [key: string]: any
}
export type Viewport = Record<string, any>
