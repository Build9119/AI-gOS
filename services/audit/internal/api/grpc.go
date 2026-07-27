package api

import (
	"context"

	"github.com/ai-gos/audit-service/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/grpc"
)

type server struct {
	pb.UnimplementedAuditServiceServer
	store *db.MemoryStore
}

func RegisterAuditServer(s grpc.ServiceRegistrar, store *db.MemoryStore) {
	pb.RegisterAuditServiceServer(s, &server{store: store})
}

func (s *server) RecordEvent(ctx context.Context, req *pb.RecordEventRequest) (*pb.RecordEventResponse, error) {
	id := s.store.Record(req)
	return &pb.RecordEventResponse{Id: id, Recorded: true}, nil
}

func (s *server) ListEvents(ctx context.Context, req *pb.ListEventsRequest) (*pb.ListEventsResponse, error) {
	events, total := s.store.List(req)
	return &pb.ListEventsResponse{Events: events, Total: int32(total)}, nil
}

func (s *server) GetAuditStats(ctx context.Context, req *pb.GetAuditStatsRequest) (*pb.AuditStatsResponse, error) {
	return s.store.GetStats(), nil
}
