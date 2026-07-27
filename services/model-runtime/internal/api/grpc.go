package api

import (
	"context"

	"github.com/ai-gos/model-runtime/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/grpc"
)

type modelServer struct {
	pb.UnimplementedModelRuntimeServer
	store *db.MemoryStore
}

func RegisterModelRuntimeServer(s grpc.ServiceRegistrar, store *db.MemoryStore) {
	pb.RegisterModelRuntimeServer(s, &modelServer{store: store})
}

func (s *modelServer) ListModels(ctx context.Context, req *pb.ListModelsRequest) (*pb.ListModelsResponse, error) {
	models := s.store.ListModels()
	return &pb.ListModelsResponse{Models: models, Total: int32(len(models))}, nil
}

func (s *modelServer) GetModel(ctx context.Context, req *pb.GetModelRequest) (*pb.Model, error) {
	return s.store.GetModel(req.Id), nil
}

func (s *modelServer) DeployModel(ctx context.Context, req *pb.DeployModelRequest) (*pb.DeployModelResponse, error) {
	model := s.store.DeployModel(req)
	return &pb.DeployModelResponse{
		Model:   model,
		Message: "Model deployed successfully",
	}, nil
}

func (s *modelServer) HealthCheck(ctx context.Context, req *pb.ModelHealthCheckRequest) (*pb.ModelHealthCheckResponse, error) {
	return s.store.Health(), nil
}
