# Этап сборки фронтенда
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.ts ./
COPY tsconfig.json tsconfig.app.json tsconfig.node.json ./
COPY public ./public
COPY src ./src

ARG VITE_API_URL=/api/afisha
ARG VITE_CDN_URL=/content/afisha

ENV VITE_API_URL=${VITE_API_URL}
ENV VITE_CDN_URL=${VITE_CDN_URL}

RUN npm run build

# Финальный образ содержит только готовый frontend
# При запуске контейнер копирует его в общий volume для Nginx
FROM alpine:3.20 AS production

WORKDIR /app

COPY --from=build /app/dist ./dist

CMD ["sh", "-c", "rm -rf /output/* && cp -r /app/dist/. /output/"]