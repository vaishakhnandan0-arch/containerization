FROM node:20-alpine as build
WORKDIR /app
COPY package.json .
COPY . .
RUN npm install && npm run build

FROM nginx:1.25-alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
