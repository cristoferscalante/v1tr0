"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Plus, Pencil, Search, Star } from "lucide-react"
import { campo, chip, cop, tarjeta, botonPildora, botonPrimario } from "@/components/brand/ui"
import { api, type Producto } from "./api"
import { ProductoEditor } from "./ProductoEditor"

export function ProductosPanel() {
  const [productos, setProductos] = useState<Producto[] | null>(null)
  const [error, setError] = useState("")
  const [q, setQ] = useState("")
  const [categoria, setCategoria] = useState("all")
  const [inactivos, setInactivos] = useState(true)
  const [editando, setEditando] = useState<Producto | "nuevo" | null>(null)

  const cargar = useCallback(async () => {
    try {
      const r = await api<{ products: Producto[] }>("/api/admin/products?includeInactive=true")
      setProductos(r.products)
      setError("")
    } catch (e) {
      setError((e as Error).message)
    }
  }, [])
  useEffect(() => { void cargar() }, [cargar])

  const categorias = useMemo(() => [...new Set((productos ?? []).map((p) => p.category))].sort(), [productos])
  const visibles = useMemo(
    () => (productos ?? []).filter((p) =>
      (inactivos || p.isActive !== false) &&
      (categoria === "all" || p.category === categoria) &&
      (!q.trim() || p.name.toLowerCase().includes(q.trim().toLowerCase()))),
    [productos, q, categoria, inactivos],
  )

  const alternar = async (p: Producto) => {
    try {
      await api(`/api/admin/products/${p.id}`, { method: "PATCH", json: { isActive: p.isActive === false } })
      await cargar()
    } catch (e) {
      setError((e as Error).message)
    }
  }

  return (
    <section aria-label="Productos">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative min-w-52 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-textSubtle" />
          <input className={`${campo} pl-10`} placeholder="Buscar producto…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar producto" />
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-xs text-textMuted">
          <input type="checkbox" className="size-4 accent-mint" checked={inactivos} onChange={(e) => setInactivos(e.target.checked)} /> Mostrar ocultos
        </label>
        <button onClick={() => setEditando("nuevo")} className={botonPrimario}><Plus className="size-4" /> Nuevo producto</button>
      </div>

      {categorias.length > 1 && (
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {["all", ...categorias].map((c) => (
            <button key={c} onClick={() => setCategoria(c)} className={chip(categoria === c)} aria-pressed={categoria === c}>{c === "all" ? "Todas" : c}</button>
          ))}
        </div>
      )}

      {error && <p role="alert" className="mb-4 rounded-xl border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-3 py-2 text-sm text-[#ff8a8a]">{error}</p>}
      {!productos && !error && <p className="text-sm text-textMuted">Cargando…</p>}
      {productos && visibles.length === 0 && (
        <div className={`rounded-2xl p-10 text-center ${tarjeta}`}>
          <p className="text-textPrimary">No hay productos que mostrar.</p>
          <p className="mt-1 text-sm text-textMuted">Crea el primero con «Nuevo producto».</p>
        </div>
      )}

      <ul className="grid gap-3">
        {visibles.map((p) => {
          const oculto = p.isActive === false
          return (
            <li key={p.id} className={`flex items-center gap-4 rounded-2xl p-3 sm:p-4 ${tarjeta} ${oculto ? "opacity-70" : ""}`}>
              <div className="size-16 shrink-0 overflow-hidden rounded-xl border border-white/[0.07] bg-black/30 sm:size-20">
                {p.images?.[0] ? <img src={p.images[0]} alt="" className="size-full object-cover" loading="lazy" /> : <div className="flex size-full items-center justify-center text-[10px] text-textSubtle">Sin foto</div>}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate font-semibold text-textPrimary">{p.name}</h3>
                  {p.isFeatured && <Star className="size-3.5 fill-mint text-mint" aria-label="Destacado" />}
                  <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${oculto ? "border-white/15 text-textSubtle" : "border-mint/40 text-mint"}`}>{oculto ? "Oculto" : "Visible"}</span>
                </div>
                <p className="mt-0.5 text-xs text-textMuted">{p.category}{p.subcategory ? ` · ${p.subcategory}` : ""} · {p.stock != null && p.stock >= 0 ? `${p.stock} en stock` : "bajo pedido"}</p>
                <p className="mt-1 font-mono text-sm text-textPrimary">
                  {cop(p.price)} {p.originalPrice && <span className="ml-1 text-xs text-textSubtle line-through">{cop(p.originalPrice)}</span>}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <button onClick={() => setEditando(p)} className={botonPildora}><Pencil className="size-3.5" /> Editar</button>
                <button onClick={() => alternar(p)} className={botonPildora}>{oculto ? "Mostrar" : "Ocultar"}</button>
              </div>
            </li>
          )
        })}
      </ul>

      {editando && (
        <ProductoEditor
          producto={editando === "nuevo" ? null : editando}
          categorias={categorias}
          onClose={() => setEditando(null)}
          onSaved={() => { setEditando(null); void cargar() }}
        />
      )}
    </section>
  )
}
