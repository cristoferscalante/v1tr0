"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import BackgroundAnimation from "@/components/home/animations/BackgroundAnimation"
import { ProductosPanel } from "@/components/tienda-admin/ProductosPanel"
import { PedidosPanel } from "@/components/tienda-admin/PedidosPanel"
import { botonPildora, botonPrimario, chip, eyebrow, tarjeta } from "@/components/brand/ui"

/** Único administrador de la tienda: productos y pedidos. */
export default function AdminTiendaPage() {
  const { data, status } = useSession()
  const [tab, setTab] = useState<"productos" | "pedidos">("productos")

  useEffect(() => {
    if (status === "unauthenticated") window.location.assign("/login?next=/admin")
  }, [status])

  if (status !== "authenticated" || !data) return <Pantalla><p className="text-sm text-textMuted">Cargando…</p></Pantalla>

  if (data.user.role !== "admin")
    return (
      <Pantalla>
        <p className={eyebrow}>Acceso restringido</p>
        <h1 className="mt-2 text-xl font-semibold text-textPrimary">Esta sección es solo para el administrador de la tienda</h1>
        <div className="mt-5 flex justify-center gap-3">
          <Link href="/tienda" className={botonPrimario}>Ir a la tienda</Link>
          <button onClick={() => signOut()} className={botonPildora}>Salir</button>
        </div>
      </Pantalla>
    )

  return (
    <div className="relative min-h-dvh bg-background">
      <BackgroundAnimation />
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className={eyebrow}>V1TR0 · Tienda</p>
            <h1 className="text-lg font-semibold text-textPrimary">Administración</h1>
          </div>
          <nav className="flex items-center gap-3" aria-label="Administración">
            <Link href="/tienda" className="text-xs text-textMuted transition-colors hover:text-mint">Ver tienda</Link>
            <span className="hidden text-xs text-textSubtle sm:inline">{data.user.email}</span>
            <button onClick={() => signOut()} className={botonPildora}>Salir</button>
          </nav>
        </div>
      </header>
      <main className="relative z-10 mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6 flex gap-2" role="tablist" aria-label="Secciones">
          {(["productos", "pedidos"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={chip(tab === t) + " !px-4 !py-1.5 !text-sm capitalize"}>{t}</button>
          ))}
        </div>
        {tab === "productos" ? <ProductosPanel /> : <PedidosPanel />}
      </main>
    </div>
  )
}

function Pantalla({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh items-center justify-center bg-background px-4">
      <BackgroundAnimation />
      <div className={`relative z-10 max-w-md rounded-3xl p-8 text-center ${tarjeta}`}>{children}</div>
    </div>
  )
}
