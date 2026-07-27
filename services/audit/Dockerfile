FROM golang:1.26-alpine AS builder
WORKDIR /build
COPY go.work ./
COPY pkg/protos ./pkg/protos
COPY services/audit ./services/audit
RUN cd services/audit && go build -o /app/audit ./cmd/...

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /app/audit /audit
EXPOSE 8083 50054
ENTRYPOINT ["/audit"]