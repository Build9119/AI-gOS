FROM golang:1.23-alpine AS builder

WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -o /connector-hub ./cmd/...

FROM gcr.io/distroless/static-debian12:nonroot
WORKDIR /
COPY --from=builder /connector-hub /connector-hub
USER nonroot:nonroot
EXPOSE 8089
EXPOSE 50060
ENTRYPOINT ["/connector-hub"]