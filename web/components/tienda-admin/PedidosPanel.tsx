"use client"

import { useCallback, useEffect, useState } from "react"
import { campo, chip, cop, tarjeta, botonPildora } from "@/components/brand/ui"
import { api, type Pedido } from "./api"

const ESTADOS: Record<string, string> = {
  pending: "Pendiente de pago", confirmed: "Confirmado", paid: "Pagado", processing: "Preparando", shipped: "Enviado",
  delivered: "Entregado", cancelled: "Cancelado", failed: "Pago fallido", refunded: "Reembolsado",
}
const GESTIONABLES = ["confirmed", "paid", "processing", "shipped", "delivered", "cancelled"]
const tono = (s: string) =>
  ["paid", "processing", "shipped", "delivered"].includes(s) ? "border-mint/40 text-mint"
  : s === "pending" ? "border-white/20 text-textMuted" : "border-[#ff8a8a]/40 text-[#ff8a8a]"

export function PedidosPanel() {
  const [pedidos, setPedidos] = useState<Pedido[] | null>(null)
  const [filtro, setFiltro] = useState("all")
  const [error, setError] = useState("")
  const [guia, setGuia] = useState<Record<string, string>>({})

  const cargar = useCallback(async () => {
    try {
      const r = await api<{ orders: Pedido[] }>(`/api/admin/orders?status=${filtro}`)
      setPedidos(r.orders)
      setError("")
    } catch (e) {
      setError((e as Error).message)
    }
  }, [filtro])
  useEffect(() => { void cargar() }, [cargar])

  const actualizar = async (id: string, cambios: { status?: string; trackingNumber?: string; markPaid?: boolean }) => {
    try {
      await api(`/api/admin/orders/${id}`, { method: "PATCH", json: cambios })
      await cargar()
    } catch (e) {
      setError((e as Error).message)
    }
  }

  return (
    <section aria-label="Pedidos">
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
        {["all", "pending", "paid", "processing", "shipped", "delivered", "cancelled"].map((s) => (
          <button key={s} onClick={() => setFiltro(s)} className={chip(filtro === s)} aria-pressed={filtro === s}>{s === "all" ? "Todos" : ESTADOS[s]}</button>
        ))}
      </div>

      {error && <p role="alert" className="mb-4 rounded-xl border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-3 py-2 text-sm text-[#ff8a8a]">{error}</p>}
      {!pedidos && !error && <p className="text-sm text-textMuted">Cargando…</p>}
      {pedidos && pedidos.length === 0 && (
        <div className={`rounded-2xl p-10 text-center ${tarjeta}`}><p className="text-textPrimary">Aún no hay pedidos.</p><p className="mt-1 text-sm text-textMuted">Aparecerán aquí cuando alguien compre.</p></div>
      )}

      <ul className="grid gap-3">
        {pedidos?.map((p) => (
          <li key={p.id} className={`rounded-2xl p-4 sm:p-5 ${tarjeta}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-sm text-textPrimary">{p.orderNumber}</p>
                <p className="mt-0.5 text-xs text-textMuted">{p.createdAt ? new Date(p.createdAt).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" }) : ""} · {p.customerName ?? "Cliente"} · {p.customerEmail}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-base font-semibold text-textPrimary">{cop(p.total)}</p>
                <span className={`mt-1 inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${tono(p.status)}`}>{ESTADOS[p.status] ?? p.status}</span>
              </div>
            </div>

            {p.customer && (
              <div className="mt-3 rounded-xl border border-white/[0.07] bg-black/20 p-3 text-xs text-textMuted">
                <p className="text-textPrimary">{p.customer.name} · {p.customer.phone}</p>
                <p className="mt-0.5">{p.customer.address}, {p.customer.city}</p>
                {p.customer.notes && <p className="mt-0.5 text-textSubtle">Nota: {p.customer.notes}</p>}
              </div>
            )}

            <ul className="mt-3 space-y-1 border-t border-white/[0.07] pt-3 text-sm text-textMuted">
              {p.items.map((i) => <li key={i.slug} className="flex justify-between gap-3"><span>{i.quantity} × {i.name}</span><span className="font-mono text-xs">{cop(i.totalPrice)}</span></li>)}
            </ul>

            {p.paymentStatus !== "paid" && p.metadata?.canal === "manual" && p.status === "pending" && (
              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-4">
                <p className="text-xs text-textMuted">Sin pasarela: coordina el pago con el cliente y confírmalo aquí.</p>
                <button className={botonPildora} onClick={() => actualizar(p.id, { markPaid: true })}>Marcar como pagado</button>
                <button className={botonPildora} onClick={() => actualizar(p.id, { status: "cancelled" })}>Cancelar</button>
              </div>
            )}

            {p.paymentStatus === "paid" && p.status !== "cancelled" && (
              <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-white/[0.07] pt-4">
                <div>
                  <label htmlFor={`s-${p.id}`} className="mb-1 block font-mono text-[11px] uppercase tracking-[0.16em] text-textSubtle">Estado del envío</label>
                  <select id={`s-${p.id}`} className={`${campo} w-48`} value={p.status} onChange={(e) => actualizar(p.id, { status: e.target.value })}>
                    {GESTIONABLES.map((s) => <option key={s} value={s}>{ESTADOS[s]}</option>)}
                  </select>
                </div>
                <div className="min-w-44 flex-1">
                  <label htmlFor={`g-${p.id}`} className="mb-1 block font-mono text-[11px] uppercase tracking-[0.16em] text-textSubtle">Número de guía</label>
                  <div className="flex gap-2">
                    <input id={`g-${p.id}`} className={campo} placeholder="Opcional" value={guia[p.id] ?? p.metadata?.trackingNumber ?? ""} onChange={(e) => setGuia((g) => ({ ...g, [p.id]: e.target.value }))} />
                    <button className={botonPildora} onClick={() => actualizar(p.id, { trackingNumber: guia[p.id] ?? "" })}>Guardar</button>
                  </div>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
