import { auth } from "@/auth"
import { db } from "@/lib/db"
import { orders, orderItems, products } from "@/lib/db/schema"
import { inArray, and, eq } from "drizzle-orm"
import { NextResponse } from "next/server"
import { buildWompiCheckoutUrl } from "@/lib/wompi"

const MAX_LINEAS = 30
const MAX_CANTIDAD = 99
const txt = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")

/**
 * Compra sin cuenta. El navegador manda los productos y los datos de envío; los precios
 * se leen SIEMPRE de la base. Si hay pasarela (Wompi) devuelve su URL de pago; si no,
 * el pedido queda registrado como pendiente para que la tienda coordine el pago.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Record<string, any>

  const c = body.customer ?? {}
  const customer = {
    name: txt(c.name, 120), email: txt(c.email, 254).toLowerCase(), phone: txt(c.phone, 30),
    city: txt(c.city, 80), address: txt(c.address, 200), notes: txt(c.notes, 500),
  }
  if (customer.name.length < 2) return NextResponse.json({ error: "Escribe tu nombre completo" }, { status: 400 })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customer.email)) return NextResponse.json({ error: "Correo inválido" }, { status: 400 })
  if (customer.phone.replace(/\D/g, "").length < 7) return NextResponse.json({ error: "Escribe un teléfono de contacto" }, { status: 400 })
  if (!customer.city || customer.address.length < 5) return NextResponse.json({ error: "Escribe la ciudad y la dirección de envío" }, { status: 400 })

  // Líneas: se unen duplicados y se validan cantidades.
  const pedido = new Map<string, number>()
  for (const l of Array.isArray(body.items) ? body.items.slice(0, MAX_LINEAS) : []) {
    const id = typeof l?.productId === "string" ? l.productId : ""
    const q = Number(l?.quantity)
    if (!/^[0-9a-f-]{36}$/i.test(id) || !Number.isInteger(q) || q < 1 || q > MAX_CANTIDAD) {
      return NextResponse.json({ error: "Hay productos con datos inválidos en el carrito" }, { status: 400 })
    }
    pedido.set(id, Math.min(MAX_CANTIDAD, (pedido.get(id) ?? 0) + q))
  }
  if (pedido.size === 0) return NextResponse.json({ error: "Carrito vacío" }, { status: 400 })

  const filas = await db.select().from(products)
    .where(and(inArray(products.id, [...pedido.keys()]), eq(products.isActive, true)))
  if (filas.length !== pedido.size) {
    return NextResponse.json({ error: "Alguno de los productos ya no está disponible. Actualiza el carrito." }, { status: 409 })
  }
  for (const p of filas) {
    const q = pedido.get(p.id)!
    if (p.stock != null && p.stock >= 0 && q > p.stock) {
      return NextResponse.json({ error: `Solo quedan ${p.stock} unidades de ${p.name}` }, { status: 409 })
    }
  }

  const total = filas.reduce((s, p) => s + Number(p.price) * pedido.get(p.id)!, 0)
  if (!(total > 0)) return NextResponse.json({ error: "El total de la orden no es válido" }, { status: 400 })

  const orderNumber = `V1TR0-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
  const frontendUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"

  // Con pasarela configurada se arma la URL ANTES de guardar; sin ella el pedido se registra igual.
  const conPasarela = !!process.env.WOMPI_PUBLIC_KEY && !!process.env.WOMPI_INTEGRITY_KEY
  let checkoutUrl: string | null = null
  if (conPasarela) {
    try {
      checkoutUrl = await buildWompiCheckoutUrl({
        reference: orderNumber,
        amountInCents: Math.round(total * 100),
        currency: "COP",
        redirectUrl: `${frontendUrl}/checkout/confirmacion?order=__ORDER_ID__`,
        customerEmail: customer.email,
      })
    } catch {
      return NextResponse.json({ error: "Pasarela de pago no disponible" }, { status: 503 })
    }
  }

  const session = await auth().catch(() => null)
  const [order] = await db.insert(orders).values({
    profileId: session?.user?.id ?? null,
    orderNumber,
    subtotal: String(total),
    total: String(total),
    currency: "COP",
    wompiReference: orderNumber,
    notes: customer.notes || null,
    metadata: { customer, canal: conPasarela ? "wompi" : "manual" },
  }).returning()
  if (!order) return NextResponse.json({ error: "Error al crear la orden" }, { status: 500 })

  await db.insert(orderItems).values(filas.map((p) => ({
    orderId: order.id,
    productId: p.id,
    productName: p.name,
    productSlug: p.slug,
    quantity: pedido.get(p.id)!,
    unitPrice: String(p.price),
    totalPrice: String(Number(p.price) * pedido.get(p.id)!),
  })))

  return NextResponse.json({
    orderId: order.id,
    orderNumber,
    wompiUrl: checkoutUrl ? checkoutUrl.replace("__ORDER_ID__", order.id) : null,
  })
}
