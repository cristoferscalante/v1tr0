import { forwardRef, type AnchorHTMLAttributes } from "react"

type Href = string | { pathname?: string; query?: Record<string, string | number | undefined>; hash?: string }

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: Href
  prefetch?: boolean | null
  replace?: boolean
  scroll?: boolean
  shallow?: boolean
  passHref?: boolean
  legacyBehavior?: boolean
}

export function hrefToString(href: Href): string {
  if (typeof href === "string") return href
  const q = href.query
    ? "?" + new URLSearchParams(Object.entries(href.query).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)])).toString()
    : ""
  return `${href.pathname ?? ""}${q}${href.hash ? `#${href.hash}` : ""}`
}

/** `next/link` sin enrutador cliente: el sitio es multipágina, un enlace es un `<a>`. */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, prefetch: _p, replace: _r, scroll: _s, shallow: _sh, passHref: _ph, legacyBehavior: _l, children, ...rest },
  ref,
) {
  return (
    <a ref={ref} href={hrefToString(href)} {...rest}>
      {children}
    </a>
  )
})

export default Link
