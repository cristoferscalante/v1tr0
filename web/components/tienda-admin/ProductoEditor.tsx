"use client"

import { useEffect, useRef, useState } from "react"
import { ImagePlus, X } from "lucide-react"
import { campo, etiqueta, eyebrow, tarjeta, botonPildora, botonPrimario } from "@/components/brand/ui"
import { api, slugify, type Producto } from "./api"

const VACIO = {
  name: "", slug: "", shortDescription: "", description: "", price: "", originalPrice: "",
  category: "", subcategory: "", badge: "", productType: "physical", stock: "", ilimitado: true, isFeatured: false, isActive: true,
  images: [] as string[],
}

export function ProductoEditor({ producto, categorias, onClose, onSaved }: {
  producto: Producto | null
  categorias: string[]
  onClose: () => void
  onSaved: () => void
}) {
  const [f, setF] = useState(VACIO)
  const [slugManual, setSlugManual] = useState(false)
  const [error, setError] = useState("")
  const [guardando, setGuardando] = useState(false)
  const [subiendo, setSubiendo] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!producto) return setF(VACIO)
    setSlugManual(true)
    setF({
      name: producto.name, slug: producto.slug, shortDescription: producto.shortDescription ?? "",
      description: producto.description ?? "", price: String(Number(producto.price)),
      originalPrice: producto.originalPrice ? String(Number(producto.originalPrice)) : "",
      category: producto.category, subcategory: producto.subcategory ?? "", badge: producto.badge ?? "", productType: producto.productType === "digital" ? "digital" : "physical",
      stock: producto.stock != null && producto.stock >= 0 ? String(producto.stock) : "",
      ilimitado: producto.stock == null || producto.stock < 0, isFeatured: !!producto.isFeatured,
      isActive: producto.isActive !== false, images: producto.images ?? [],
    })
  }, [producto])

  const set = <K extends keyof typeof VACIO>(k: K, v: (typeof VACIO)[K]) => setF((p) => ({ ...p, [k]: v }))

  const subir = async (files: FileList | null) => {
    if (!files?.length) return
    setSubiendo(true)
    setError("")
    try {
      const urls: string[] = []
      for (const file of Array.from(files)) {
        const fd = new FormData()
        fd.append("file", file)
        const r = await api<{ url: string }>("/api/admin/uploads", { method: "POST", body: fd })
        urls.push(r.url)
      }
      setF((p) => ({ ...p, images: [...p.images, ...urls] }))
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setSubiendo(false)
      if (fileRef.current) fileRef.current.value = ""
    }
  }

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!f.name.trim() || !f.slug.trim() || !f.category.trim() || !(Number(f.price) > 0))
      return setError("Nombre, slug, categoría y un precio mayor a cero son obligatorios.")
    setGuardando(true)
    const cuerpo = {
      name: f.name.trim(), slug: f.slug.trim(), shortDescription: f.shortDescription.trim() || null,
      description: f.description.trim() || null, price: Number(f.price),
      originalPrice: f.originalPrice ? Number(f.originalPrice) : null,
      category: f.category.trim(), subcategory: f.subcategory.trim() || null, badge: f.badge.trim() || null, productType: f.productType,
      stock: f.ilimitado ? -1 : Math.max(0, Math.floor(Number(f.stock) || 0)),
      isFeatured: f.isFeatured, images: f.images,
    }
    try {
      if (producto) await api(`/api/admin/products/${producto.id}`, { method: "PATCH", json: { ...cuerpo, isActive: f.isActive } })
      else {
        const creado = await api<Producto>("/api/admin/products", { method: "POST", json: cuerpo })
        if (!f.isActive) await api(`/api/admin/products/${creado.id}`, { method: "PATCH", json: { isActive: false } })
      }
      onSaved()
    } catch (err) {
      setError((err as Error).message.includes("unique") ? "Ya existe un producto con ese slug." : (err as Error).message)
      setGuardando(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/70 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={guardar} className={`flex h-full w-full max-w-xl flex-col overflow-y-auto border-l ${tarjeta} !bg-ink`} role="dialog" aria-modal="true" aria-label={producto ? "Editar producto" : "Nuevo producto"}>
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.07] bg-ink px-6 py-4">
          <div>
            <p className={eyebrow}>{producto ? "Editar" : "Nuevo"}</p>
            <h2 className="text-lg font-semibold text-textPrimary">{producto ? producto.name : "Producto"}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="flex size-9 items-center justify-center rounded-full border border-white/15 text-textMuted transition-colors hover:border-mint/50 hover:text-mint"><X className="size-4" /></button>
        </header>

        <div className="space-y-5 px-6 py-6">
          <div>
            <label className={etiqueta} htmlFor="p-name">Nombre</label>
            <input id="p-name" className={campo} value={f.name} onChange={(e) => { set("name", e.target.value); if (!slugManual) set("slug", slugify(e.target.value)) }} />
          </div>
          <div>
            <label className={etiqueta} htmlFor="p-slug">Slug (dirección en la tienda)</label>
            <input id="p-slug" className={`${campo} font-mono`} value={f.slug} onChange={(e) => { setSlugManual(true); set("slug", slugify(e.target.value)) }} />
          </div>
          <div>
            <label className={etiqueta} htmlFor="p-short">Descripción corta</label>
            <input id="p-short" className={campo} value={f.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} />
          </div>
          <div>
            <label className={etiqueta} htmlFor="p-desc">Descripción</label>
            <textarea id="p-desc" rows={4} className={`${campo} resize-y`} value={f.description} onChange={(e) => set("description", e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={etiqueta} htmlFor="p-price">Precio (COP)</label>
              <input id="p-price" type="number" min="0" step="100" className={campo} value={f.price} onChange={(e) => set("price", e.target.value)} />
            </div>
            <div>
              <label className={etiqueta} htmlFor="p-old">Precio anterior</label>
              <input id="p-old" type="number" min="0" step="100" className={campo} value={f.originalPrice} onChange={(e) => set("originalPrice", e.target.value)} placeholder="Opcional" />
            </div>
            <div>
              <label className={etiqueta} htmlFor="p-cat">Categoría</label>
              <input id="p-cat" list="categorias" className={campo} value={f.category} onChange={(e) => set("category", e.target.value)} />
              <datalist id="categorias">{categorias.map((c) => <option key={c} value={c} />)}</datalist>
            </div>
            <div>
              <label className={etiqueta} htmlFor="p-sub">Subcategoría</label>
              <input id="p-sub" className={campo} value={f.subcategory} onChange={(e) => set("subcategory", e.target.value)} />
            </div>
            <div>
              <label className={etiqueta} htmlFor="p-tipo">Tipo</label>
              <select id="p-tipo" className={campo} value={f.productType} onChange={(e) => set("productType", e.target.value)}>
                <option value="physical">Físico (con envío)</option>
                <option value="digital">Digital</option>
              </select>
            </div>
            <div>
              <label className={etiqueta} htmlFor="p-badge">Etiqueta (ej. Nuevo)</label>
              <input id="p-badge" className={campo} value={f.badge} onChange={(e) => set("badge", e.target.value)} />
            </div>
            <div>
              <label className={etiqueta} htmlFor="p-stock">Inventario</label>
              <input id="p-stock" type="number" min="0" disabled={f.ilimitado} className={campo} value={f.stock} onChange={(e) => set("stock", e.target.value)} placeholder={f.ilimitado ? "Sin límite" : "Unidades"} />
              <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs text-textMuted">
                <input type="checkbox" className="size-4 accent-mint" checked={f.ilimitado} onChange={(e) => set("ilimitado", e.target.checked)} /> Sin límite (bajo pedido)
              </label>
            </div>
          </div>

          <fieldset>
            <legend className={etiqueta}>Imágenes (la primera es la principal)</legend>
            <div className="grid grid-cols-4 gap-3">
              {f.images.map((src, i) => (
                <div key={src + i} className="group relative aspect-square overflow-hidden rounded-xl border border-white/[0.07] bg-black/30">
                  <img src={src} alt="" className="size-full object-cover" loading="lazy" />
                  {i === 0 && <span className="absolute left-1 top-1 rounded-full bg-mint px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-[#04201c]">Principal</span>}
                  <button type="button" onClick={() => set("images", f.images.filter((_, j) => j !== i))} aria-label="Quitar imagen" className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100"><X className="size-3.5" /></button>
                </div>
              ))}
              <button type="button" onClick={() => fileRef.current?.click()} disabled={subiendo} className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-white/20 text-xs text-textMuted transition-colors hover:border-mint/50 hover:text-mint disabled:opacity-50">
                <ImagePlus className="size-5" /> {subiendo ? "Subiendo…" : "Subir"}
              </button>
            </div>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden onChange={(e) => subir(e.target.files)} />
            <p className="mt-2 text-xs text-textSubtle">JPG, PNG, WebP o GIF, hasta 5 MB cada una. Se guardan en tu propio servidor.</p>
          </fieldset>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-textPrimary"><input type="checkbox" className="size-4 accent-mint" checked={f.isActive} onChange={(e) => set("isActive", e.target.checked)} /> Visible en la tienda</label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-textPrimary"><input type="checkbox" className="size-4 accent-mint" checked={f.isFeatured} onChange={(e) => set("isFeatured", e.target.checked)} /> Destacado</label>
          </div>

          {error && <p role="alert" className="rounded-xl border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-3 py-2 text-xs text-[#ff8a8a]">{error}</p>}
        </div>

        <footer className="sticky bottom-0 mt-auto flex justify-end gap-3 border-t border-white/[0.07] bg-ink px-6 py-4">
          <button type="button" onClick={onClose} className={botonPildora}>Cancelar</button>
          <button type="submit" disabled={guardando || subiendo} className={botonPrimario}>{guardando ? "Guardando…" : "Guardar"}</button>
        </footer>
      </form>
    </div>
  )
}
