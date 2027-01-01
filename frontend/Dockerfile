FROM node:24-alpine AS build

WORKDIR /app

COPY package.json package-lock.json /app/
RUN npm ci

COPY . /app/

# Public build-time configuration only (never bake private secrets into frontend bundles)
ARG VITE_BACKEND_BASEURL=""
ARG VITE_CLOUDINARY_BASE=""
ARG VITE_KOFI_URL=""
ARG VITE_MOMO_QR_URL=""

ENV VITE_BACKEND_BASEURL=${VITE_BACKEND_BASEURL} \
    VITE_CLOUDINARY_BASE=${VITE_CLOUDINARY_BASE} \
    VITE_KOFI_URL=${VITE_KOFI_URL} \
    VITE_MOMO_QR_URL=${VITE_MOMO_QR_URL}

RUN npm run build

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
