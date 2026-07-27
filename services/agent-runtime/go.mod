module github.com/ai-gos/agent-runtime

go 1.26.5

require (
	github.com/ai-gos/protos v0.0.0-00010101000000-000000000000
	google.golang.org/grpc v1.82.1
)

replace github.com/ai-gos/protos => ../../pkg/protos
