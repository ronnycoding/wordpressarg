# syntax=docker/dockerfile:1

# Production image for the Next.js 16 app, deployed to Cloud Run.
# Multi-stage build: install deps -> build standalone bundle -> minimal runner.

FROM node:22-alpine AS deps
WORKDIR /app
# `postinstall` runs `prisma generate`, so the schema must be present first.
COPY package.json package-lock.json ./
COPY prisma ./prisma
COPY prisma.config.ts ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# `public/` is empty and untracked by git, so it's absent on a CI checkout;
# ensure it exists so the runner stage's COPY of it doesn't fail.
RUN mkdir -p public
# `build` script runs `prisma generate && next build`; standalone output is
# enabled via next.config.ts (output: "standalone").
ENV NEXT_TELEMETRY_DISABLED=1
# Placeholder values satisfy the fail-fast env validation in src/lib/env.ts
# while Next collects page data during the build. These are confined to the
# builder stage and never reach the runtime image — Cloud Run injects the real
# DATABASE_URL / JWT_SECRET from Secret Manager.
ENV DATABASE_URL="postgresql://build:build@localhost:5432/build?schema=public"
ENV JWT_SECRET="docker-build-placeholder-secret-min-32-chars"
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# Cloud Run injects PORT; Next's standalone server honors it.
ENV PORT=8080

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

# Standalone server + static assets + public files.
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 8080
CMD ["node", "server.js"]
