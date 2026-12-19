import Page from "@/views/(marketing)/tienda/[slug]/TiendaSlugClient"
import { island } from "@/shells/marketing"

// El slug se lee de la URL en el navegador: los productos de la base de datos no existen en el build.
export default island(Page, { routeParams: "/tienda/:slug" })
