# Disposable Home Assistant with the Calee integration built from the
# source tree given as build context (repo root, or a `git archive` of a ref).
ARG HA_IMAGE=ghcr.io/home-assistant/home-assistant:stable
ARG NODE_IMAGE=node:24-bookworm-slim

FROM ${NODE_IMAGE} AS build
WORKDIR /src/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund || npm install --no-audit --no-fund
COPY custom_components/ /src/custom_components/
COPY frontend/src ./src
COPY frontend/tsconfig.json frontend/vite.config.ts ./
RUN npx vite build

FROM ${HA_IMAGE}
# Installed at build time so the running instance needs no network access.
RUN pip install --no-cache-dir "aiomysql>=0.2.0" "asyncpg>=0.29.0"
COPY --from=build /src/custom_components /config/custom_components
