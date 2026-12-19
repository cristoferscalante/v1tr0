import { db } from "@/lib/db"
import { orders } from "@/lib/db/schema"
import { descontarStock } from "@/lib/orders"
import { eq } from "drizzle-orm"
import { NextResponse } from "next/server"
import { requireAdminSession, AdminAuthError } from "@/lib/auth/require-admin"

// El pago lo fija Wompi; el admin solo gestiona el despacho.
const ESTADOS = ["paid", "processing", "shipped", "delivered", "cancelled"]

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdminSession()
  } catch (e) {
    if (e instanceof AdminAuthError) return e.response
    throw e
  }
  const { id } = await params
  const body = (await req.json().catch(() => ({}))) as { status?: string; trackingNumber?: string; notes?: string; markPaid?: boolean }
  const current = await db.select().from(orders).where(eq(orders.id, id)).then((r) => r[0])
  if (!current) return NextResponse.json({ error: "Pedido no encontrado" }, { status: 404 })

  const updates: Partial<typeof orders.$inferInsert> = { updatedAt: new Date() }
  // Pedidos sin pasarela: el admin confirma el pago recibido (transferencia, contraentrega, etc.).
  if (body.markPaid) {
    if ((current.metadata as any)?.canal !== "manual") return NextResponse.json({ error: "El pago de este pedido lo confirma la pasarela" }, { status: 409 })
    if (current.paymentStatus !== "paid") {
      updates.paymentStatus = "paid"
      updates.status = "paid"
      await descontarStock(id)
    }
  }
  if (body.status !== undefined) {
    if (!ESTADOS.includes(body.status)) return NextResponse.json({ error: "Estado inválido" }, { status: 400 })
    if (body.status !== "cancelled" && current.paymentStatus !== "paid" && !body.markPaid)
      return NextResponse.json({ error: "El pedido aún no está pagado" }, { status: 409 })
    updates.status = body.status
  }
  if (body.notes !== undefined) updates.notes = String(body.notes).slice(0, 1000)
  if (body.trackingNumber !== undefined)
    updates.metadata = { ...((current.metadata as object) ?? {}), trackingNumber: String(body.trackingNumber).slice(0, 80) }

  const updated = await db.update(orders).set(updates).where(eq(orders.id, id)).returning().then((r) => r[0])
  return NextResponse.json(updated)
}
