# ============================================================
# Dockerfile — Visual Regression Testing POC
# ============================================================
# Multi-stage build:
#   Stage 1 (builder): Install deps + build React app
#   Stage 2 (tester):  Playwright + Percy testing environment
#   Stage 3 (runner):  Lightweight production server
#
# Usage:
#   Build test image:   docker build --target tester -t vr-poc:test .
#   Run tests:          docker run -e PERCY_TOKEN=xxx vr-poc:test
#   Build prod image:   docker build --target runner -t vr-poc:prod .
#   Run prod server:    docker run -p 4173:4173 vr-poc:prod
# ============================================================

# ── Stage 1: Builder ──────────────────────────────────────────
FROM node:20-slim AS builder

WORKDIR /app

# Copy package files first for better layer caching
# Docker caches this layer until package.json changes
COPY package.json package-lock.json ./

# Install all dependencies (including devDependencies for build)
RUN npm ci

# Copy source files
COPY . .

# Build the React application
RUN npm run build

# ── Stage 2: Tester ──────────────────────────────────────────
FROM mcr.microsoft.com/playwright:v1.40.0-focal AS tester

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install all dependencies
RUN npm ci

# Install Playwright browser dependencies
RUN npx playwright install --with-deps chromium

# Copy source and built app
COPY --from=builder /app/dist ./dist
COPY . .

# Environment variables with defaults
ENV BASE_URL=http://localhost:4173
ENV CI=true

# Run tests with Percy
CMD ["sh", "-c", "npm run start:preview & sleep 3 && npx percy exec -- npx playwright test"]

# ── Stage 3: Runner (production preview server) ───────────────
FROM node:20-alpine AS runner

WORKDIR /app

# Only copy what's needed to serve the built app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist
COPY vite.config.ts ./

EXPOSE 4173

CMD ["npm", "run", "preview"]
