FROM node:24-alpine AS build

WORKDIR /app

COPY package.json package-lock.json /app/
RUN npm ci

COPY . /app/

# Compile-time override for backend base URL
# If empty app uses same-origin requests
ARG VITE_BACKEND_BASEURL=
ENV VITE_BACKEND_BASEURL=${VITE_BACKEND_BASEURL}

RUN npm run build

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
