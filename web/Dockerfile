# ---- Web: Astro estático servido por Caddy ----
FROM node:24-alpine AS build
RUN corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ARG PUBLIC_SITE_URL=https://v1tr0.com
ARG PUBLIC_GA_ID=
ARG PUBLIC_FB_PIXEL_ID=
ENV PUBLIC_SITE_URL=$PUBLIC_SITE_URL PUBLIC_GA_ID=$PUBLIC_GA_ID PUBLIC_FB_PIXEL_ID=$PUBLIC_FB_PIXEL_ID
RUN pnpm build

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
EXPOSE 80 443
