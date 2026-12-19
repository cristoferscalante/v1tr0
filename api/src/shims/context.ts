import { AsyncLocalStorage } from "node:async_hooks"

/** La petición en curso, para que `auth()` pueda leer la cookie sin recibir argumentos (igual que en Next). */
export const requestContext = new AsyncLocalStorage<{ request: Request }>()
