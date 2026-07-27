FROM golang:1.26-alpine AS builder
WORKDIR /build
COPY go.work ./
COPY pkg ./pkg
COPY services/inventory ./services/inventory
COPY services/audit ./services/audit
COPY services/discovery ./services/discovery
COPY services/policy ./services/policy
COPY services/security-runtime ./services/security-runtime
COPY services/agent-runtime ./services/agent-runtime
COPY services/model-runtime ./services/model-runtime
COPY services/workflow-runtime ./services/workflow-runtime
COPY services/prompt-runtime ./services/prompt-runtime
COPY services/connector-hub ./services/connector-hub
COPY services/data-layer ./services/data-layer
RUN GOWORK=/build/go.work go build -o /app/service ./services/inventory/cmd/...

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /app/service /service
EXPOSE 8080
ENTRYPOINT ["/service"]
