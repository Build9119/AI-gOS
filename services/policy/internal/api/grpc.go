package api

import (
	"context"

	"github.com/ai-gos/policy-service/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/grpc"
)

type server struct {
	pb.UnimplementedPolicyServiceServer
	store *db.MemoryStore
}

func RegisterPolicyServer(s grpc.ServiceRegistrar, store *db.MemoryStore) {
	pb.RegisterPolicyServiceServer(s, &server{store: store})
}

func (s *server) Evaluate(ctx context.Context, req *pb.EvaluateRequest) (*pb.EvaluateResponse, error) {
	return s.store.Evaluate(req.AssetId, req.Action, req.Context)
}

func (s *server) ListPolicies(ctx context.Context, req *pb.ListPoliciesRequest) (*pb.ListPoliciesResponse, error) {
	policies, total := s.store.ListPolicies()
	return &pb.ListPoliciesResponse{Policies: policies, Total: int32(total)}, nil
}
