"use client"

import React, { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { GsapErrorBoundary } from './GsapErrorBoundary'

// Registrar plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

interface GsapContextType {
  isReady: boolean
  isLoading: boolean
  error: Error | null
  retry: () => void
}

const GsapContext = createContext<GsapContextType | undefined>(undefined)

interface GsapProviderProps {
  children: ReactNode
  initialDelay?: number
  maxRetries?: number
  showProgress?: boolean
}

/**
 * Proveedor global de GSAP que maneja la inicialización y estado
 * Asegura que GSAP esté completamente listo antes de renderizar componentes
 */
export function GsapProvider({ 
  children, 
  initialDelay = 100,
  maxRetries = 3 
}: Omit<GsapProviderProps, 'showProgress'>) {
  const [isReady, setIsReady] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  const initializeGsap = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      // Esperar el delay inicial
      await new Promise(resolve => setTimeout(resolve, initialDelay))

      // Verificar que estamos en el cliente
      if (typeof window === 'undefined') {
        throw new Error('GSAP requires browser environment')
      }

      // Verificar que GSAP está disponible
      if (typeof gsap === 'undefined') {
        throw new Error('GSAP is not available')
      }

      // Verificar que ScrollTrigger está disponible
      if (typeof ScrollTrigger === 'undefined') {
        throw new Error('ScrollTrigger is not available')
      }

      // Configuración global de GSAP
      gsap.config({
        force3D: true,
        nullTargetWarn: false
      })

      // Configuración de ScrollTrigger
      ScrollTrigger.config({
        ignoreMobileResize: true,
        autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
      })

      // Pequeño delay adicional para asegurar que todo esté listo
      await new Promise(resolve => setTimeout(resolve, 50))

      setIsReady(true)
      setIsLoading(false)
      setRetryCount(0)

    } catch (err) {
      const error = err as Error
      console.error('Error initializing GSAP:', error)
      setError(error)
      setIsLoading(false)
      
      // Retry automático si no se han agotado los intentos
      if (retryCount < maxRetries) {
        setTimeout(() => {
          setRetryCount(prev => prev + 1)
          initializeGsap()
        }, 1000 * (retryCount + 1)) // Delay incremental
      }
    }
  }, [initialDelay, retryCount, maxRetries])

  const retry = () => {
    setRetryCount(0)
    initializeGsap()
  }

  useEffect(() => {
    initializeGsap()
  }, [initializeGsap])

  // Las secciones fijadas (showcase horizontal, anatomía) calculan su recorrido
  // a partir del ancho real del contenido, que depende de las fuentes. Si los
  // triggers se crean antes de que las fuentes terminen de cargar, el `end` del
  // pin queda mal medido y la animación parece cortarse o desalinearse. Un
  // refresh tras `fonts.ready` (y tras `load`) lo vuelve a medir sobre el
  // layout definitivo. Es idempotente y barato.
  useEffect(() => {
    if (!isReady || typeof window === 'undefined') {
      return
    }
    let cancelled = false
    const refresh = () => {
      if (!cancelled) {
        ScrollTrigger.refresh()
      }
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {})
    }
    if (document.readyState !== 'complete') {
      window.addEventListener('load', refresh, { once: true })
    }
    return () => {
      cancelled = true
      window.removeEventListener('load', refresh)
    }
  }, [isReady])

  const contextValue: GsapContextType = {
    isReady,
    isLoading,
    error,
    retry
  }

  return (
    <GsapContext.Provider value={contextValue}>
      <GsapErrorBoundary>
        {/* Sin loader propio: la carga visible la cuenta cada página (en el
            home, la intro del hero). Uno aquí competía con ella. */}
        {children}
      </GsapErrorBoundary>
    </GsapContext.Provider>
  )
}

/**
 * Hook para acceder al contexto de GSAP
 */
export function useGsapContext() {
  const context = useContext(GsapContext)
  if (context === undefined) {
    throw new Error('useGsapContext must be used within a GsapProvider')
  }
  return context
}

export default GsapProvider