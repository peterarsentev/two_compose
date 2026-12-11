FROM golang:1.25-alpine AS api-build
WORKDIR /src
COPY go.mod main.go ./
RUN CGO_ENABLED=0 go build -trimpath -o /out/api .

FROM busybox:1.37 AS api
COPY --from=api-build /out/api /usr/local/bin/api
USER 65534:65534
EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/api"]

FROM node:24-alpine AS web-build
WORKDIR /src
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY web/build.mjs web/index.html ./
COPY web/src/ ./src/
RUN npm run build

FROM nginx:stable-alpine AS web
COPY web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=web-build /src/dist/ /usr/share/nginx/html/
