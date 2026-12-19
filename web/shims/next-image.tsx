import { forwardRef, type CSSProperties, type ImgHTMLAttributes } from "react"

export interface StaticImageData {
  src: string
  height: number
  width: number
  blurDataURL?: string
}

export interface ImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "placeholder"> {
  src: string | StaticImageData
  width?: number | string
  height?: number | string
  fill?: boolean
  priority?: boolean
  quality?: number | string
  sizes?: string
  placeholder?: string
  blurDataURL?: string
  unoptimized?: boolean
  loader?: unknown
  onLoadingComplete?: unknown
  overrideSrc?: string
}

/** `next/image` sin optimizador: las imágenes se optimizan en el build (ver scripts/optimize-images.mjs). */
const Image = forwardRef<HTMLImageElement, ImageProps>(function Image(
  { src, width, height, fill, priority, quality: _q, placeholder: _ph, blurDataURL: _b, unoptimized: _u, loader: _l, onLoadingComplete: _o, overrideSrc: _os, style, loading, alt, ...rest },
  ref,
) {
  const url = typeof src === "string" ? src : src.src
  const fillStyle: CSSProperties | undefined = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
    : undefined
  return (
    <img
      ref={ref}
      src={url}
      alt={alt ?? ""}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority ? "eager" : (loading ?? "lazy")}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      style={{ ...fillStyle, ...style }}
      {...rest}
    />
  )
})

export default Image
