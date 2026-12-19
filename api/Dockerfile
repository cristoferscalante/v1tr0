# ---- API (Hono + Drizzle) ----
FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY . .
RUN pnpm build

FROM base AS prod-deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --prod

FROM node:24-alpine AS runner
ENV NODE_ENV=production PORT=8000 RUN_MIGRATIONS=true
WORKDIR /app
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/drizzle ./drizzle
COPY package.json ./
# Imágenes de productos subidas desde el admin (volumen compartido con el contenedor web).
RUN mkdir -p /data/uploads && chown node:node /data/uploads
ENV UPLOADS_DIR=/data/uploads
USER node
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=3s --start-period=15s CMD wget -qO- http://127.0.0.1:8000/health || exit 1
CMD ["node", "dist/index.js"]
