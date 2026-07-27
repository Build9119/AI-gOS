package api

import (
	"context"
	"fmt"
	"time"

	"github.com/ai-gos/agent-runtime/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type agentServer struct {
	pb.UnimplementedAgentRuntimeServer
	store *db.MemoryStore
}

func RegisterAgentRuntimeServer(s grpc.ServiceRegistrar, store *db.MemoryStore) {
	pb.RegisterAgentRuntimeServer(s, &agentServer{store: store})
}

func agentToPB(a *db.Agent) *pb.Agent {
	return &pb.Agent{
		Id:         a.ID,
		Name:       a.Name,
		Status:     a.Status,
		Type:       a.Type,
		Model:      a.Model,
		MemoryType: a.MemoryType,
		Tools:      a.Tools,
		CreatedAt:  a.CreatedAt,
		Replicas:   int32(a.Replicas),
	}
}

func (s *agentServer) DeployAgent(ctx context.Context, req *pb.DeployAgentRequest) (*pb.DeployAgentResponse, error) {
	agent := s.store.Deploy(req.Name, req.Type, req.Model)
	return &pb.DeployAgentResponse{
		Agent:   agentToPB(agent),
		Message: "Agent deployed successfully",
	}, nil
}

func (s *agentServer) ListAgents(ctx context.Context, req *pb.AgentListRequest) (*pb.AgentListResponse, error) {
	agents := s.store.List()
	pbAgents := make([]*pb.Agent, len(agents))
	for i, a := range agents {
		pbAgents[i] = agentToPB(a)
	}
	return &pb.AgentListResponse{Agents: pbAgents, Total: int32(len(agents))}, nil
}

func (s *agentServer) GetAgent(ctx context.Context, req *pb.GetAgentRequest) (*pb.Agent, error) {
	a, ok := s.store.Get(req.Id)
	if !ok {
		return nil, status.Errorf(codes.NotFound, "agent %s not found", req.Id)
	}
	return agentToPB(a), nil
}

func (s *agentServer) DeleteAgent(ctx context.Context, req *pb.DeleteAgentRequest) (*pb.DeleteAgentResponse, error) {
	ok := s.store.Remove(req.Id)
	return &pb.DeleteAgentResponse{Success: ok}, nil
}

func (s *agentServer) StopAgent(ctx context.Context, req *pb.StopAgentRequest) (*pb.Agent, error) {
	a := s.store.SetStatus(req.Id, "stopped")
	if a == nil {
		return nil, status.Errorf(codes.NotFound, "agent %s not found", req.Id)
	}
	return agentToPB(a), nil
}

func (s *agentServer) StartAgent(ctx context.Context, req *pb.StartAgentRequest) (*pb.Agent, error) {
	a := s.store.SetStatus(req.Id, "running")
	if a == nil {
		return nil, status.Errorf(codes.NotFound, "agent %s not found", req.Id)
	}
	return agentToPB(a), nil
}

func (s *agentServer) ScaleAgent(ctx context.Context, req *pb.ScaleAgentRequest) (*pb.ScaleAgentResponse, error) {
	a, ok := s.store.Get(req.Id)
	if !ok {
		return nil, status.Errorf(codes.NotFound, "agent %s not found", req.Id)
	}
	a.Replicas = int(req.Replicas)
	return &pb.ScaleAgentResponse{Agent: agentToPB(a)}, nil
}

func (s *agentServer) HealthCheck(ctx context.Context, req *pb.AgentHealthCheckRequest) (*pb.AgentHealthCheckResponse, error) {
	h := s.store.Health()
	return &pb.AgentHealthCheckResponse{
		Status:     fmt.Sprintf("%v", h["status"]),
		Service:    "agent-runtime",
		AgentCount: int32(h["total"].(int)),
	}, nil
}

var _ = time.Now
