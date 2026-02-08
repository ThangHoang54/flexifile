FROM node:24-alpine AS build

WORKDIR /app

COPY package.json package-lock.json /app/
RUN npm ci

COPY . /app/

# Compile-time override for backend base URL
# If empty app uses same-origin requests
ARG VITE_BACKEND_BASEURL=
ENV VITE_BACKEND_BASEURL=${VITE_BACKEND_BASEURL}
ENV VITE_EMAIL_JS_PUBLIC_KEY=${VITE_EMAIL_JS_PUBLIC_KEY}
ENV VITE_EMAILJS_SERVICE_ID=${VITE_EMAILJS_SERVICE_ID}
ENV VITE_EMAILJS_TEMPLATE_ID=${VITE_EMAILJS_TEMPLATE_ID}
ENV VITE_API_KEY_CLOUDINARY=${VITE_API_KEY_CLOUDINARY}
ENV VITE_API_SECRET_CLOUDINARY=${VITE_API_SECRET_CLOUDINARY}
ENV VITE_CLOUDINARY_BASE=${VITE_CLOUDINARY_BASE}


RUN npm run build

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
