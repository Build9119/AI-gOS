# =============================================================================
# AI-GOS — Production Multi-Stage Dockerfile
# Builds all 12 Go services and the Next.js frontend
# =============================================================================

# ── Stage 1: Go Builder ──────────────────────────────────────────────────────
FROM golang:1.26-alpine AS go-builder
WORKDIR /build
RUN apk add --no-cache protobuf-dev git
COPY go.work go.sum ./
COPY pkg/protos ./pkg/protos
COPY pkg/shared ./pkg/shared

# Build all services
ARG SERVICE
COPY services/$SERVICE ./services/$SERVICE
RUN cd services/$SERVICE && go build -o /app/service ./cmd/...

# ── Stage 2: Runtime ─────────────────────────────────────────────────────────
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=go-builder /app/service /service
EXPOSE 8080
ENTRYPOINT ["/service"]
