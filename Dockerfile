# syntax=docker/dockerfile:1.19
# check=error=true

FROM --platform=$BUILDPLATFORM node:25-bookworm-slim@sha256:81db02c4b671288a03915da9534dbd54f96d0e7c24d80ccc54f5b36b2e684370 AS frontend-build
WORKDIR /src
ENV NPM_CONFIG_AUDIT=false \
    NPM_CONFIG_FUND=false \
    NPM_CONFIG_UPDATE_NOTIFIER=false

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund

COPY index.html tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts components.json ./
COPY public ./public
COPY scripts ./scripts
COPY src ./src
RUN npm run build

FROM --platform=$BUILDPLATFORM golang:1.24-bookworm@sha256:1a6d4452c65dea36aac2e2d606b01b4a029ec90cc1ae53890540ce6173ea77ac AS server-build
ARG TARGETOS
ARG TARGETARCH
WORKDIR /src/server
COPY server/go.mod ./
COPY server/main.go ./
RUN --mount=type=cache,target=/root/.cache/go-build \
    CGO_ENABLED=0 GOOS=${TARGETOS:-linux} GOARCH=${TARGETARCH:-amd64} \
    go build -trimpath -ldflags="-s -w" -o /out/server .

FROM gcr.io/distroless/static-debian13:nonroot@sha256:8ce6dd87e9823c5b48dcfb2c8604714ccb351ce59607327bcc4957448da279b5 AS runtime
LABEL org.opencontainers.image.title="idwick Web" \
      org.opencontainers.image.description="Official website and documentation portal for idwick (idwick.nvclab.com)" \
      org.opencontainers.image.source="https://github.com/NvcLab/idwick-web" \
      org.opencontainers.image.licenses="MIT"

WORKDIR /srv
COPY --from=server-build --chown=65532:65532 /out/server /server
COPY --from=frontend-build --chown=65532:65532 /src/dist /srv/www

EXPOSE 8080
STOPSIGNAL SIGTERM
USER 65532:65532

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD ["/server", "-healthcheck"]

ENTRYPOINT ["/server"]
