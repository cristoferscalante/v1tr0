"use client"

import { useEffect, useState, type FormEvent } from "react"
import { X, Loader2 } from "lucide-react"
import { Campo } from "@/components/brand/Campo"
import { botonPrimario, botonPildora, cop, eyebrow, etiqueta, campo, tarjeta } from "@/components/brand/ui"

interface Linea { productId: string; name: string | null; quantity: number; priceSnapshot: string }

/** Datos de envío y contacto: la compra no requiere cuenta. */
export function CheckoutDialog({ items, onClose }: { items: Linea[]; onClose: () => void }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", city: "", address: "", notes: "" })
  const [error, setError] = useState("")
  const [enviando, setEnviando] = useState(false)
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }))
  const total = items.reduce((s, i) => s + (Number(i.priceSnapshot) || 0) * i.quantity, 0)

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && !enviando && onClose()
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  }, [enviando, onClose])

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    setError("")
    setEnviando(true)
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer: f, items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })) }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error ?? "No pudimos registrar el pedido. Intenta de nuevo.")
        return
      }
      // Con pasarela: se paga en Wompi y vuelve a la confirmación. Sin pasarela: el pedido queda registrado.
      window.location.href = data.wompiUrl ?? `/checkout/confirmacion?order=${data.orderId}&modo=manual`
    } catch {
      setError("No pudimos conectar. Revisa tu conexión e intenta de nuevo.")
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label="Datos de envío">
      <form onSubmit={enviar} noValidate className={`max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl p-5 sm:rounded-3xl sm:p-7 ${tarjeta}`}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className={eyebrow}>Finalizar compra</p>
            <h2 className="mt-1 text-xl font-semibold text-textPrimary">Datos de envío</h2>
            <p className="mt-1 text-xs text-textMuted">Sin cuenta: solo necesitamos dónde y cómo contactarte.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="flex size-9 items-center justify-center rounded-full text-textMuted hover:text-mint"><X className="size-5" /></button>
        </div>

        <div className="space-y-4">
          <Campo label="Nombre completo" autoComplete="name" value={f.name} onChange={set("name")} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Campo label="Correo" type="email" autoComplete="email" value={f.email} onChange={set("email")} />
            <Campo label="Teléfono / WhatsApp" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Campo label="Ciudad" autoComplete="address-level2" value={f.city} onChange={set("city")} />
            <Campo label="Dirección" autoComplete="street-address" value={f.address} onChange={set("address")} />
          </div>
          <div>
            <label htmlFor="co-notas" className={etiqueta}>Notas (opcional)</label>
            <textarea id="co-notas" rows={2} className={campo} value={f.notes} onChange={set("notes")} maxLength={500} />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
          <span className="text-sm text-textMuted">Cantidad: {items.reduce((s, i) => s + i.quantity, 0)}</span>
          <span className="font-mono text-lg font-semibold text-textPrimary">{cop(total)}</span>
        </div>

        {error && <p role="alert" className="mt-4 rounded-xl border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-3 py-2 text-xs text-[#ff8a8a]">{error}</p>}

        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} disabled={enviando} className={botonPildora}>Seguir comprando</button>
          <button type="submit" disabled={enviando} className={botonPrimario}>
            {enviando ? <><Loader2 className="size-4 animate-spin" />Enviando…</> : "Confirmar pedido"}
          </button>
        </div>
      </form>
    </div>
  )
}
