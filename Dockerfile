# Build stage
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --force
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
# Fix: Change the path to match our WORKDIR
COPY --from=build /app/dist/dosiwa-client-cesium/. /usr/share/nginx/html/

COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
