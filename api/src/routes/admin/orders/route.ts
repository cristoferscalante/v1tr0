import { db } from "@/lib/db"
import { orders, orderItems, profiles } from "@/lib/db/schema"
import { desc, eq, inArray } from "drizzle-orm"
import { NextResponse } from "next/server"
import { requireAdminSession, AdminAuthError } from "@/lib/auth/require-admin"

/** Pedidos de la tienda, del más reciente al más antiguo, con cliente y productos. */
export async function GET(req: Request) {
  try {
    await requireAdminSession()
  } catch (e) {
    if (e instanceof AdminAuthError) return e.response
    throw e
  }
  const status = new URL(req.url).searchParams.get("status")
  const rows = await db
    .select({ order: orders, name: profiles.name, email: profiles.email })
    .from(orders)
    .leftJoin(profiles, eq(profiles.id, orders.profileId))
    .where(status && status !== "all" ? eq(orders.status, status) : undefined)
    .orderBy(desc(orders.createdAt))
    .limit(200)

  const ids = rows.map((r) => r.order.id)
  const items = ids.length ? await db.select().from(orderItems).where(inArray(orderItems.orderId, ids)) : []
  const byOrder = new Map<string, typeof items>()
  for (const it of items) byOrder.set(it.orderId, [...(byOrder.get(it.orderId) ?? []), it])

  return NextResponse.json({
    orders: rows.map(({ order, name, email }) => ({
      ...order,
      customerName: name ?? (order.metadata as any)?.customer?.name ?? null,
      customerEmail: email ?? (order.metadata as any)?.customer?.email ?? null,
      customer: (order.metadata as any)?.customer ?? null,
      items: (byOrder.get(order.id) ?? []).map((i) => ({
        name: i.productName,
        slug: i.productSlug,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        totalPrice: i.totalPrice,
      })),
    })),
  })
}
