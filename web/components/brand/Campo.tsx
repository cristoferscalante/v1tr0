"use client"

import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react"
import { Eye, EyeOff } from "lucide-react"
import { campo, etiqueta } from "./ui"

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; icono?: ReactNode; ayuda?: string }

/** Campo de formulario con etiqueta mono; los de contraseña llevan botón para mostrar/ocultar. */
export function Campo({ label, icono, ayuda, type = "text", className = "", ...rest }: Props) {
  const id = useId()
  const [ver, setVer] = useState(false)
  const esClave = type === "password"
  return (
    <div>
      <label htmlFor={id} className={etiqueta}>{label}</label>
      <div className="relative">
        {icono && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-textSubtle">{icono}</span>}
        <input
          id={id}
          type={esClave && ver ? "text" : type}
          className={`${campo} ${icono ? "pl-10" : ""} ${esClave ? "pr-11" : ""} ${className}`}
          {...rest}
        />
        {esClave && (
          <button
            type="button"
            onClick={() => setVer((v) => !v)}
            aria-label={ver ? "Ocultar contraseña" : "Mostrar contraseña"}
            className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-textMuted transition-colors hover:text-mint focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-mint/50"
          >
            {ver ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        )}
      </div>
      {ayuda && <p className="mt-1.5 text-xs text-textSubtle">{ayuda}</p>}
    </div>
  )
}
