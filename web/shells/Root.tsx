"use client"

import type { ReactNode } from "react"
import { Providers } from "./providers"
import { GsapErrorBoundary } from "@/components/global/GsapErrorBoundary"
import { GsapProvider } from "@/components/global/GsapProvider"
import ClientCursorWrapper from "@/components/ui/ClientCursorWrapper"
import FloatingSocialButton from "@/components/global/FloatingSocialButton"
import MatrixPageTransition from "@/components/global/MatrixPageTransition"
import { PathContext } from "@/shims/path-context"

/** Lo que antes era el layout raíz de Next: proveedores globales y extras visuales. */
export function Root({ children, path }: { children: ReactNode; path?: string }) {
  return (
    <PathContext.Provider value={path ?? null}>
      <GsapErrorBoundary>
        <GsapProvider initialDelay={150} maxRetries={5}>
          <Providers>
            {children}
            <MatrixPageTransition />
            <ClientCursorWrapper />
            <FloatingSocialButton />
          </Providers>
        </GsapProvider>
      </GsapErrorBoundary>
    </PathContext.Provider>
  )
}
