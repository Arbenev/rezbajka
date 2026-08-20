# Debian, not Alpine: sharp's prebuilt binaries target glibc, and the build
# stage needs it (via scripts/panels.mjs) even though it never ships in the
# runtime image — see the runner stage note below.
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# public/panels/* ships pre-generated and committed (scripts/panels.mjs
# reads a private, gitignored source PDF that isn't in the build context —
# see PLAN.md's privacy section), so the build only needs to compile the
# app, not regenerate assets.
RUN npm run build

# next.config.ts sets images.unoptimized — Next's build tracer drops sharp
# from .next/standalone because nothing at runtime imports it, so the
# runtime image never carries it despite it being a normal dependency.
FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# The official Node image already ships an unprivileged `node` user (uid
# 1000) — no need to create one.
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 3000
CMD ["node", "server.js"]
