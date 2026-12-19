"use client"

import type { ReactNode } from "react"
import NavBar from "@/components/global/NavBar"
import BackgroundAnimation from "@/components/home/animations/BackgroundAnimation"
import { tarjeta, eyebrow } from "./ui"

/** Marco de las pantallas de acceso: mismo fondo "matrix" y tarjeta que el home. */
export function AuthShell({ etiqueta, titulo, subtitulo, children, pie }: {
  etiqueta: string
  titulo: string
  subtitulo?: string
  children: ReactNode
  pie?: ReactNode
}) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <BackgroundAnimation />
      <div className="fixed inset-x-0 top-0 z-50 flex justify-center">
        <NavBar />
      </div>
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 pb-12 pt-28">
        <section className={`w-full max-w-md rounded-3xl p-6 shadow-2xl sm:p-8 ${tarjeta}`}>
          <p className={eyebrow}>{etiqueta}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-textPrimary">{titulo}</h1>
          {subtitulo && <p className="mt-2 text-sm leading-relaxed text-textMuted">{subtitulo}</p>}
          <div className="mt-6">{children}</div>
          {pie && <div className="mt-6 border-t border-white/[0.07] pt-5 text-center text-sm text-textMuted">{pie}</div>}
        </section>
      </main>
    </div>
  )
}
