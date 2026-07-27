FROM golang:1.26-alpine AS builder
WORKDIR /build
COPY go.work ./
COPY pkg/protos ./pkg/protos
COPY services/security-runtime ./services/security-runtime
RUN cd services/security-runtime && go build -o /app/security ./cmd/...

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /app/security /security
EXPOSE 8084 50055
ENTRYPOINT ["/security"]