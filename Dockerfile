# =====================================================================
#  Dockerfile multi-stage para la API NestJS
#  Etapa 1 (builder): instala TODO y compila TypeScript -> dist/
#  Etapa 2 (production): imagen final liviana, solo deps de produccion
#  Cada instruccion (FROM, COPY, RUN...) genera una CAPA de la imagen.
# =====================================================================

# ---------- Etapa 1: build ----------
FROM node:20-alpine AS builder
WORKDIR /app

# Copiamos solo los manifiestos primero para aprovechar la cache de capas:
# si package*.json no cambia, Docker reutiliza la capa de npm ci.
COPY package*.json ./
RUN npm ci

# Ahora el codigo y compilamos
COPY tsconfig*.json nest-cli.json ./
COPY src ./src
RUN npm run build

# ---------- Etapa 2: production ----------
FROM node:20-alpine AS production
WORKDIR /app
ENV NODE_ENV=production

# Solo dependencias de produccion (imagen mas pequena y segura)
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Traemos el compilado y los estaticos desde la etapa builder
COPY --from=builder /app/dist ./dist
COPY public ./public

EXPOSE 3000
CMD ["node", "dist/main.js"]
