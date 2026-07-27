package api

import (
	"context"

	"github.com/ai-gos/workflow-runtime/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/grpc"
)

type workflowServer struct {
	pb.UnimplementedWorkflowRuntimeServer
	store *db.MemoryStore
}

func RegisterWorkflowRuntimeServer(s grpc.ServiceRegistrar, store *db.MemoryStore) {
	pb.RegisterWorkflowRuntimeServer(s, &workflowServer{store: store})
}

func (s *workflowServer) ListWorkflows(ctx context.Context, req *pb.ListWorkflowsRequest) (*pb.ListWorkflowsResponse, error) {
	workflows := s.store.ListWorkflows()
	return &pb.ListWorkflowsResponse{Workflows: workflows, Total: int32(len(workflows))}, nil
}

func (s *workflowServer) GetWorkflow(ctx context.Context, req *pb.GetWorkflowRequest) (*pb.Workflow, error) {
	return s.store.GetWorkflow(req.Id), nil
}

func (s *workflowServer) TriggerWorkflow(ctx context.Context, req *pb.TriggerWorkflowRequest) (*pb.TriggerWorkflowResponse, error) {
	return s.store.TriggerWorkflow(req.WorkflowId), nil
}

func (s *workflowServer) HealthCheck(ctx context.Context, req *pb.WorkflowHealthCheckRequest) (*pb.WorkflowHealthCheckResponse, error) {
	return s.store.Health(), nil
}
