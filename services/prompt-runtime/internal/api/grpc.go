package api

import (
	"context"

	"github.com/ai-gos/prompt-runtime/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/grpc"
)

type promptServer struct {
	pb.UnimplementedPromptRuntimeServer
	store *db.MemoryStore
}

func RegisterPromptRuntimeServer(s grpc.ServiceRegistrar, store *db.MemoryStore) {
	pb.RegisterPromptRuntimeServer(s, &promptServer{store: store})
}

func (s *promptServer) ListPrompts(ctx context.Context, req *pb.ListPromptsRequest) (*pb.ListPromptsResponse, error) {
	prompts := s.store.ListPrompts()
	return &pb.ListPromptsResponse{Prompts: prompts, Total: int32(len(prompts))}, nil
}

func (s *promptServer) CreatePrompt(ctx context.Context, req *pb.CreatePromptRequest) (*pb.Prompt, error) {
	return s.store.CreatePrompt(req), nil
}

func (s *promptServer) GetPrompt(ctx context.Context, req *pb.GetPromptRequest) (*pb.Prompt, error) {
	return s.store.GetPrompt(req.Id), nil
}

func (s *promptServer) EvaluatePrompt(ctx context.Context, req *pb.EvaluatePromptRequest) (*pb.EvaluatePromptResponse, error) {
	return s.store.EvaluatePrompt(req.PromptId, req.Input, req.Variables), nil
}

func (s *promptServer) HealthCheck(ctx context.Context, req *pb.PromptHealthCheckRequest) (*pb.PromptHealthCheckResponse, error) {
	return s.store.Health(), nil
}
