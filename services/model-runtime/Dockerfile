FROM golang:1.26-alpine AS builder
WORKDIR /build
COPY go.work ./
COPY pkg/protos ./pkg/protos
COPY services/model-runtime ./services/model-runtime
RUN cd services/model-runtime && CGO_ENABLED=0 go build -o /app/service ./cmd/...

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /app/service /service
EXPOSE 8080
ENTRYPOINT ["/service"]
