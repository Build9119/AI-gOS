FROM golang:1.26-alpine AS builder
WORKDIR /build
COPY go.work ./
COPY pkg/protos ./pkg/protos
COPY services/discovery ./services/discovery
RUN cd services/discovery && go build -o /app/discovery ./cmd/...

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /app/discovery /discovery
EXPOSE 8081 50052
ENTRYPOINT ["/discovery"]