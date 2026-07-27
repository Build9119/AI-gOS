package api

import (
	"context"

	"github.com/ai-gos/discovery-service/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/grpc"
)

type server struct {
	pb.UnimplementedDiscoveryServiceServer
	store *db.MemoryStore
}

func RegisterDiscoveryServer(s grpc.ServiceRegistrar, store *db.MemoryStore) {
	pb.RegisterDiscoveryServiceServer(s, &server{store: store})
}

func (s *server) RunDiscovery(ctx context.Context, req *pb.RunDiscoveryRequest) (*pb.RunDiscoveryResponse, error) {
	result := s.store.RunDiscovery(req.ConnectorId, req.ScanTypes)
	return result, nil
}

func (s *server) ListConnectors(ctx context.Context, req *pb.ListConnectorsRequest) (*pb.ListConnectorsResponse, error) {
	connectors := s.store.ListConnectors()
	return &pb.ListConnectorsResponse{Connectors: connectors}, nil
}

func (s *server) GetDiscoveryResults(ctx context.Context, req *pb.GetDiscoveryResultsRequest) (*pb.GetDiscoveryResultsResponse, error) {
	results, total := s.store.GetResults(req.Source, req.Status)
	return &pb.GetDiscoveryResultsResponse{Results: results, Total: int32(total)}, nil
}

func (s *server) GetShadowAI(ctx context.Context, req *pb.GetShadowAIRequest) (*pb.GetShadowAIResponse, error) {
	shadow, deptMap := s.store.GetShadowAI()
	return &pb.GetShadowAIResponse{
		TotalShadow:   int32(len(shadow)),
		ShadowAssets:  shadow,
		ByDepartment:  deptMap,
	}, nil
}
