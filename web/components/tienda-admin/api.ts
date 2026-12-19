/** Cliente mínimo del API del admin de tienda. Lanza Error con el mensaje del servidor. */
export async function api<T = unknown>(url: string, init: RequestInit & { json?: unknown } = {}): Promise<T> {
  const { json, headers, ...rest } = init
  const res = await fetch(url, {
    credentials: "same-origin",
    ...rest,
    headers: json !== undefined ? { "Content-Type": "application/json", ...headers } : headers,
    body: json !== undefined ? JSON.stringify(json) : rest.body,
  })
  const data = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) throw new Error(data.error ?? `Error ${res.status}`)
  return data
}

export interface Producto {
  id: string
  name: string
  slug: string
  description: string | null
  shortDescription: string | null
  price: string
  originalPrice: string | null
  category: string
  subcategory: string | null
  stock: number | null
  images: string[] | null
  badge: string | null
  productType: string
  isActive: boolean | null
  isFeatured: boolean | null
}

export interface Pedido {
  id: string
  orderNumber: string
  status: string
  paymentStatus: string | null
  total: string
  createdAt: string | null
  notes: string | null
  metadata: { trackingNumber?: string; canal?: string } | null
  customer: { name: string; email: string; phone: string; city: string; address: string; notes: string } | null
  customerName: string | null
  customerEmail: string | null
  items: { name: string; slug: string; quantity: number; unitPrice: string; totalPrice: string }[]
}

export const slugify = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80)
