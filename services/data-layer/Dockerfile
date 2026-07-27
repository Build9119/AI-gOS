FROM golang:1.26-alpine AS builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /app/data-layer ./services/data-layer/cmd/

FROM alpine:3.21
RUN apk add --no-cache ca-certificates
COPY --from=builder /app/data-layer /usr/local/bin/data-layer
EXPOSE 8090 50061
CMD ["data-layer"]