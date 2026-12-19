// ARCHIVO GENERADO por scripts/gen-routes.mjs — no editar a mano.
import type { RouteModule } from "./mount"

import * as r0 from "./routes/checkout/route"
import * as r1 from "./routes/contact/route"
import * as r2 from "./routes/meetings/route"
import * as r3 from "./routes/newsletter/route"
import * as r4 from "./routes/products/route"
import * as r5 from "./routes/quotes/route"
import * as r6 from "./routes/unified-contact/route"
import * as r7 from "./routes/admin/orders/route"
import * as r8 from "./routes/admin/products/route"
import * as r9 from "./routes/admin/uploads/route"
import * as r10 from "./routes/agent/catalog/route"
import * as r11 from "./routes/agent/quote/route"
import * as r12 from "./routes/webhooks/wompi/route"
import * as r13 from "./routes/admin/orders/[id]/route"
import * as r14 from "./routes/admin/products/[id]/route"
import * as r15 from "./routes/products/[slug]/route"
import * as r16 from "./routes/orders/[orderId]/verify/route"

export const routes: Array<{ path: string; mod: RouteModule }> = [
  { path: "/api/checkout", mod: r0 as unknown as RouteModule },
  { path: "/api/contact", mod: r1 as unknown as RouteModule },
  { path: "/api/meetings", mod: r2 as unknown as RouteModule },
  { path: "/api/newsletter", mod: r3 as unknown as RouteModule },
  { path: "/api/products", mod: r4 as unknown as RouteModule },
  { path: "/api/quotes", mod: r5 as unknown as RouteModule },
  { path: "/api/unified-contact", mod: r6 as unknown as RouteModule },
  { path: "/api/admin/orders", mod: r7 as unknown as RouteModule },
  { path: "/api/admin/products", mod: r8 as unknown as RouteModule },
  { path: "/api/admin/uploads", mod: r9 as unknown as RouteModule },
  { path: "/api/agent/catalog", mod: r10 as unknown as RouteModule },
  { path: "/api/agent/quote", mod: r11 as unknown as RouteModule },
  { path: "/api/webhooks/wompi", mod: r12 as unknown as RouteModule },
  { path: "/api/admin/orders/:id", mod: r13 as unknown as RouteModule },
  { path: "/api/admin/products/:id", mod: r14 as unknown as RouteModule },
  { path: "/api/products/:slug", mod: r15 as unknown as RouteModule },
  { path: "/api/orders/:orderId/verify", mod: r16 as unknown as RouteModule },
]
