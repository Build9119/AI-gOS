FROM golang:1.26-alpine AS builder
WORKDIR /build
COPY go.work ./
COPY pkg ./pkg
COPY services/event-engine ./services/event-engine
RUN GOWORK=/build/go.work go build -o /app/service ./services/event-engine/cmd/...
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /app/service /service
EXPOSE 8094
ENTRYPOINT ["/service"]
