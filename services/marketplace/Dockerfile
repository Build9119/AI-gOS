FROM golang:1.26-alpine AS builder
WORKDIR /build
COPY go.work ./
COPY pkg ./pkg
COPY services/marketplace ./services/marketplace
RUN GOWORK=/build/go.work go build -o /app/service ./services/marketplace/cmd/...
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /app/service /service
EXPOSE 8093
ENTRYPOINT ["/service"]
