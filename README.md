# new-v1tr0

Migración de v1tr0.com fuera de Next.js/Vercel.

| Pieza | Tecnología | Contenedor |
|---|---|---|
| Web pública, tienda y paneles | Astro (estático) + islas React | `web` (Caddy: HTTPS, estáticos, proxy `/api`) |
| API | Hono + Drizzle + auth propia (Node 24) | `api` |
| Base de datos | Postgres 17 | `db` |

Se elimina: Next.js, el backend FastAPI/Mongo/Redis (no lo usaba nadie) y toda dependencia de Vercel
(ISR, Image Optimization, Functions).

## Levantar

```bash
cp .env.example .env     # rellenar WOMPI_*, SMTP_*, SECRETS_ENCRYPTION_KEY, UPLOADTHING_TOKEN
docker compose up -d --build
```

- Local: `SITE_DOMAIN=localhost` → http://localhost
- Producción (VPS Hostinger): `SITE_DOMAIN=v1tr0.com`; Caddy pide y renueva el certificado solo
  (el DNS debe apuntar al VPS y los puertos 80/443 estar abiertos).
- La primera vez la API crea el esquema (`RUN_MIGRATIONS=true`).

## Traer los datos desde Neon

```bash
# 1. volcado desde Neon (usa la URL de conexión de Neon)
pg_dump "$NEON_URL" --no-owner --no-privileges -Fc -f v1tr0.dump

# 2. con el stack arriba, restaurar en el contenedor db
docker compose cp v1tr0.dump db:/tmp/v1tr0.dump
docker compose exec db pg_restore -U v1tr0 -d v1tr0 --no-owner --clean --if-exists /tmp/v1tr0.dump
docker compose restart api
```

Si la base ya trae las tablas y nunca pasó por el migrador, la API lo detecta y omite las migraciones.
Las sesiones existentes siguen valiendo: mismas tablas y mismos nombres de cookie de Auth.js.
Las sesiones de Vercel/Google no se conservan: la autenticación ahora es propia (correo y contraseña). Los usuarios que venían de Google no tienen contraseña; el administrador la fija con `api/scripts/user-admin.mjs set-password`.

## Wompi y Uploadthing

- Wompi: el webhook sigue en `/api/webhooks/wompi`.
- Uploadthing: define `UPLOADTHING_TOKEN`; el router vive en `api/src/lib/uploadthing.ts`.

## Cómo está armado

**`web/`** (Astro)
- `views/` es el código de páginas que venía de Next (`app/`), casi sin tocar. `shims/` reemplaza
  `next/link`, `next/image`, `next/navigation`, `next/dynamic` y `next-auth/react`, así que los ~200
  componentes siguen igual.
- `src/pages/*.astro` e `src/islands/*.tsx` se generan con `node scripts/gen-pages.mjs` (páginas
  estáticas); las rutas dinámicas están escritas a mano (`blog/[slug]`, `tags/[tag]`, `[ubicacion]`,
  `servicios/[subcategoria]`, `tienda/[slug]` y los detalles de los paneles).
- Páginas con sesión (`/admin/*`, `/client-dashboard/*`) usan `client:only`: no se renderizan en el
  servidor. Las que leían la base de datos directamente ahora piden su JSON a `/api/admin/pages/:name`.
- Rutas con parámetro resuelto en el navegador (`/tienda/<producto de la BD>`, `/admin/clientes/<id>`,
  …): Caddy sirve un cascarón `_.html` y la isla lee el parámetro de la URL.

**`api/`** (Hono)
- Los `route.ts` de Next se montan tal cual (`src/mount.ts`, generado por `scripts/gen-routes.mjs`)
  con un `next/server` mínimo en `src/shims/`. Auth propia en `api/src/auth.ts` (scrypt + sesiones en la tabla `sessions`, cookie HttpOnly).
- Límite de peticiones por IP en memoria y tope más estricto en formularios públicos.

## Defensa contra bots

- Caddy responde 403 a Bytespider y otros rastreadores agresivos (`web/Caddyfile`).
- Todo el sitio público es HTML estático: una URL inventada es un 404 barato, sin renderizado ni caché
  que escribir (lo que agotó el plan de Vercel).
- Recomendado: poner Cloudflare (gratis) delante del VPS con "Bot Fight Mode".

## Cosas que cambian respecto a Next

- URLs de etiquetas del blog: `/tags/<slug>` (antes con espacios y tildes; "CI/CD" no era una ruta válida).
- `<style jsx>` (styled-jsx de Next) pasó a `<style>` global; los estilos ya no se acotan por componente.
- Las imágenes ya no pasan por el optimizador de Next: hay 30 MB en `web/public/imagenes`;
  conviene convertirlas a WebP/AVIF (pendiente).
- La autenticación es propia (correo y contraseña). Ya no hay inicio de sesión con Google. Sin verificación de correo ni recuperación por email (para no depender de SMTP): el administrador restablece contraseñas con `api/scripts/user-admin.mjs`.
- Se quitó la ruta `/api/test-email`, `/api/clients` (deshabilitada) y `/api/blog` (ahora `/blog-index.json`
  estático) y el archivo de credenciales demo.

## Desarrollo

```bash
cd api && pnpm install && pnpm dev     # :8000, lee api/.env
cd web && pnpm install && pnpm dev     # :4321, proxy /api → :8000
```
