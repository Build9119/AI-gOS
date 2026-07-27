package api

import (
	"context"
	"fmt"

	"github.com/ai-gos/inventory-service/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/grpc"
)

type inventoryServer struct {
	pb.UnimplementedInventoryServiceServer
	store *db.MemoryStore
}

func RegisterInventoryServer(grpcServer interface{ RegisterService(sd *grpc.ServiceDesc, ss any) }, store *db.MemoryStore) {
	pb.RegisterInventoryServiceServer(grpcServer.(grpc.ServiceRegistrar), &inventoryServer{store: store})
}

func (s *inventoryServer) ListAssets(ctx context.Context, req *pb.ListAssetsRequest) (*pb.ListAssetsResponse, error) {
	assets, total := s.store.ListAssets(req.Type, req.Department, req.Status, req.Search)
	return &pb.ListAssetsResponse{Assets: assets, Total: int32(total), Page: req.Page}, nil
}

func (s *inventoryServer) GetAsset(ctx context.Context, req *pb.GetAssetRequest) (*pb.AIAsset, error) {
	asset, ok := s.store.GetAsset(req.Id)
	if !ok {
		return nil, fmt.Errorf("asset not found: %s", req.Id)
	}
	return asset, nil
}

func (s *inventoryServer) CreateAsset(ctx context.Context, req *pb.CreateAssetRequest) (*pb.AIAsset, error) {
	asset := s.store.CreateAsset(req)
	return asset, nil
}

func (s *inventoryServer) UpdateAsset(ctx context.Context, req *pb.UpdateAssetRequest) (*pb.AIAsset, error) {
	asset, ok := s.store.UpdateAsset(req)
	if !ok {
		return nil, fmt.Errorf("asset not found: %s", req.Id)
	}
	return asset, nil
}

func (s *inventoryServer) DeleteAsset(ctx context.Context, req *pb.DeleteAssetRequest) (*pb.DeleteAssetResponse, error) {
	ok := s.store.DeleteAsset(req.Id)
	return &pb.DeleteAssetResponse{Success: ok}, nil
}

func (s *inventoryServer) ListAgents(ctx context.Context, req *pb.ListAgentsRequest) (*pb.ListAgentsResponse, error) {
	agents, total := s.store.ListAgents(req.Status)
	return &pb.ListAgentsResponse{Agents: agents, Total: int32(total)}, nil
}

func (s *inventoryServer) GetAssetStats(ctx context.Context, req *pb.GetAssetStatsRequest) (*pb.AssetStatsResponse, error) {
	return s.store.GetStats(), nil
}
