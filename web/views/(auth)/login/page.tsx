"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, Lock } from "lucide-react"
import { signIn, useSession } from "next-auth/react"
import { AuthShell } from "@/components/brand/AuthShell"
import { Campo } from "@/components/brand/Campo"
import { botonPrimario } from "@/components/brand/ui"

/** Solo rutas internas: evita redirecciones abiertas hacia otros sitios. */
function destinoSeguro(next: string | null) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : null
}

export default function LoginPage() {
  const { update } = useSession()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [cargando, setCargando] = useState(false)

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!email.trim() || !password) return setError("Escribe tu correo y tu contraseña.")
    setCargando(true)
    const r = await signIn("credentials", { email: email.trim(), password })
    if (r?.error) {
      setCargando(false)
      return setError(r.error === "Credenciales inválidas" ? "Correo o contraseña incorrectos." : r.error)
    }
    const sesion = await update()
    const next = destinoSeguro(new URLSearchParams(window.location.search).get("next"))
    window.location.assign(next ?? (sesion?.user.role === "admin" ? "/admin" : "/tienda"))
  }

  return (
    <AuthShell
      etiqueta="Acceso"
      titulo="Entra a V1TR0"
      subtitulo="Con tu cuenta puedes guardar tu carrito y seguir tus pedidos."
    >
      <form onSubmit={enviar} className="space-y-4" noValidate>
        <Campo label="Correo electrónico" type="email" autoComplete="email" placeholder="tu@correo.com" icono={<Mail className="size-4" />} value={email} onChange={(e) => setEmail(e.target.value)} />
        <Campo label="Contraseña" type="password" autoComplete="current-password" placeholder="Tu contraseña" icono={<Lock className="size-4" />} value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p role="alert" className="rounded-xl border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-3 py-2 text-xs text-[#ff8a8a]">{error}</p>}
        <button type="submit" disabled={cargando} className={`${botonPrimario} w-full`}>
          {cargando ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </AuthShell>
  )
}
