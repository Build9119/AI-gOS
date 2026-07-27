FROM golang:1.26-alpine AS builder
WORKDIR /build
COPY go.work ./
COPY pkg/protos ./pkg/protos
COPY services/policy ./services/policy
RUN cd services/policy && go build -o /app/policy ./cmd/...

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /app/policy /policy
EXPOSE 8082 50053
ENTRYPOINT ["/policy"]