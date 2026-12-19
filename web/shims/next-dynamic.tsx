import { Suspense, lazy, useEffect, useState, type ComponentType, type ReactNode } from "react"

interface Options {
  ssr?: boolean
  loading?: () => ReactNode
}

type Loader<P> = () => Promise<ComponentType<P> | { default: ComponentType<P> }>

/** `next/dynamic` sobre React.lazy. Con `ssr: false` no se renderiza hasta montar en el navegador. */
export default function dynamic<P extends object = object>(loader: Loader<P>, options: Options = {}): ComponentType<P> {
  const Lazy = lazy(async () => {
    const mod = await loader()
    return "default" in (mod as object) ? (mod as { default: ComponentType<P> }) : { default: mod as ComponentType<P> }
  })
  const fallback = options.loading ? options.loading() : null

  return function DynamicComponent(props: P) {
    const [mounted, setMounted] = useState(options.ssr !== false)
    useEffect(() => setMounted(true), [])
    if (!mounted) return <>{fallback}</>
    return (
      <Suspense fallback={fallback}>
        <Lazy {...props} />
      </Suspense>
    )
  }
}
