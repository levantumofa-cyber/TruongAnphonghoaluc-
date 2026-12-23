# Stage 1: Build Vite frontend (dist/ ~4.3 MB; copyPublicDir is false)
FROM node:22-slim AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

COPY index.html vite.config.ts tsconfig.json firebase-applet-config.json ./
COPY pwa ./pwa
COPY src ./src
RUN npm run build

# Stage 2: Production runtime for Google Cloud Run
FROM node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --legacy-peer-deps

COPY --from=builder /app/dist ./dist
COPY server.ts ./server.ts
COPY server ./server
COPY public ./public

EXPOSE 8080

CMD ["node", "--import", "tsx", "server.ts"]
