package api

import (
	"context"

	"github.com/ai-gos/security-runtime/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/grpc"
)

type server struct {
	pb.UnimplementedSecurityRuntimeServer
	store *db.MemoryStore
}

func RegisterSecurityServer(s grpc.ServiceRegistrar, store *db.MemoryStore) {
	pb.RegisterSecurityRuntimeServer(s, &server{store: store})
}

func (s *server) CheckPrompt(ctx context.Context, req *pb.CheckPromptRequest) (*pb.CheckPromptResponse, error) {
	return s.store.CheckPrompt(req), nil
}

func (s *server) CheckResponse(ctx context.Context, req *pb.CheckResponseRequest) (*pb.CheckResponseResponse, error) {
	return s.store.CheckResponse(req), nil
}

func (s *server) GetThreatSummary(ctx context.Context, req *pb.GetThreatSummaryRequest) (*pb.ThreatSummaryResponse, error) {
	return s.store.GetThreatSummary(), nil
}

func (s *server) ListThreats(ctx context.Context, req *pb.ListThreatsRequest) (*pb.ListThreatsResponse, error) {
	threats, total := s.store.ListThreats(req.Severity, req.Status, req.Type)
	return &pb.ListThreatsResponse{Threats: threats, Total: int32(total)}, nil
}
