/**
 * Sustituto mínimo de `next/server`: las rutas originales solo usaban
 * `NextResponse.json` y el tipo `NextRequest`, así que se montan tal cual sobre Hono.
 */
export class NextRequest extends Request {
  get nextUrl() {
    return new URL(this.url)
  }
}

export class NextResponse<T = unknown> extends Response {
  static json<T>(data: T, init?: ResponseInit): NextResponse<T> {
    const headers = new Headers(init?.headers)
    if (!headers.has("content-type")) headers.set("content-type", "application/json")
    return new NextResponse<T>(JSON.stringify(data), { ...init, headers })
  }
  static redirect(url: string | URL, init?: number | ResponseInit): NextResponse {
    const status = typeof init === "number" ? init : (init?.status ?? 307)
    return new NextResponse(null, { status, headers: { location: String(url) } })
  }
}
