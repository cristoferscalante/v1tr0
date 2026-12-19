"use client"

import React, { useState, useEffect, useMemo, useTransition, type ReactNode } from "react"
import { List, ChevronDown, ArrowUp } from "lucide-react"
import { slugify, findElementByIdOrText } from "@/lib/utils"

interface TableOfContentsProps {
  headings: {
    level: number
    text: string
    id: string
  }[]
  children?: ReactNode
}

export default function TableOfContents({ headings, children }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("")
  const [mobileOpen, setMobileOpen] = useState(false)
  const [, startTransition] = useTransition()

  // Solo mostramos h2 y h3 para mantener el índice limpio y escaneable
  const visibleHeadings = useMemo(
    () => headings.filter((h) => h.level >= 2 && h.level <= 3),
    [headings],
  )

  const minLevel = useMemo(
    () => (visibleHeadings.length > 0 ? Math.min(...visibleHeadings.map((h) => h.level)) : 2),
    [visibleHeadings],
  )

  useEffect(() => {
    if (typeof document === "undefined" || visibleHeadings.length === 0) {
      return
    }

    let observer: IntersectionObserver | null = null

    const setupTimeout = setTimeout(() => {
      const documentHeadings = document.querySelectorAll("article h2, article h3")
      documentHeadings.forEach((heading) => {
        const headingText = heading.textContent?.trim() || ""
        if (!heading.id && headingText) {
          heading.id = slugify(headingText)
        }
      })

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((entry) => entry.isIntersecting)
          if (visible?.target?.id) {
            startTransition(() => {
              setActiveId(visible.target.id)
            })
          }
        },
        { rootMargin: "-100px 0px -70% 0px", threshold: 0 },
      )

      visibleHeadings.forEach(({ text, id }) => {
        const slugId = id || slugify(text)
        const element = document.getElementById(slugId)
        if (element) {
          observer?.observe(element)
        }
      })
    }, 300)

    return () => {
      clearTimeout(setupTimeout)
      observer?.disconnect()
    }
  }, [visibleHeadings])

  if (!visibleHeadings || visibleHeadings.length === 0) {
    return null
  }

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, slugId: string, text: string) => {
    e.preventDefault()
    const targetElement = findElementByIdOrText(slugId, text)

    if (targetElement) {
      if (!targetElement.id) {
        targetElement.id = slugId
      }
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      window.history.pushState(null, "", `#${targetElement.id}`)
      setActiveId(targetElement.id)
      setMobileOpen(false)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const renderList = () => (
    <ul className="space-y-1 border-l border-white/[0.08]">
      {visibleHeadings.map(({ level, text, id }) => {
        const slugId = id || slugify(text)
        const isActive = activeId === slugId
        const isSubHeading = level > minLevel

        return (
          <li key={slugId}>
            <a
              href={`#${slugId}`}
              onClick={(e) => handleNavigate(e, slugId, text)}
              className={`group relative -ml-px block border-l-2 py-1.5 pr-2 leading-snug transition-colors duration-200 ${
                isSubHeading ? "pl-6 text-[12.5px]" : "pl-3.5 text-[13.5px]"
              } ${
                isActive
                  ? "border-mint font-medium text-mint"
                  : "border-transparent text-[#8fa1a0] hover:border-white/25 hover:text-[#e5eeed]"
              }`}
            >
              {text}
            </a>
          </li>
        )
      })}
    </ul>
  )

  return (
    <div className="w-full">
      {/* Móvil y tablet (< lg): acordeón compacto colapsado por defecto */}
      <div className="lg:hidden rounded-xl border border-white/[0.09] bg-[#141718]/90 backdrop-blur-sm overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-white/[0.03]"
        >
          <span className="flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#e5eeed]">
            <List className="h-4 w-4 text-mint" aria-hidden="true" />
            En este artículo
            <span className="text-[#7c8e8d] font-normal">({visibleHeadings.length})</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#8fa1a0] transition-transform duration-200 ${mobileOpen ? "rotate-180 text-mint" : ""}`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && (
          <nav aria-label="Tabla de contenido" className="border-t border-white/[0.07] px-4 py-3.5">
            {renderList()}
            {children}
          </nav>
        )}
      </div>

      {/* Escritorio (>= lg): rail editorial limpio, fijo al hacer scroll */}
      <div className="hidden lg:block rounded-xl border border-white/[0.08] bg-[#141718]/70 backdrop-blur-sm p-5">
        <div className="mb-3.5 flex items-center gap-2">
          <List className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
          <h2 className="m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9fb1b0]">
            En este artículo
          </h2>
        </div>

        <nav
          aria-label="Tabla de contenido"
          className="max-h-[calc(100vh-14rem)] overflow-y-auto pr-1 scrollbar-thin"
        >
          {renderList()}
          {children}
        </nav>

        <div className="mt-4 border-t border-white/[0.07] pt-3">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs text-[#7c8e8d] transition-colors hover:text-mint"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Volver arriba
          </button>
        </div>
      </div>
    </div>
  )
}
