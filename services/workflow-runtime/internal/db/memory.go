package db

import (
	"fmt"
	"sync"
	"time"

	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type MemoryStore struct {
	mu        sync.RWMutex
	workflows map[string]*pb.Workflow
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{
		workflows: make(map[string]*pb.Workflow),
	}
}

func (s *MemoryStore) Seed() {
	entries := []struct {
		name, triggerType string
		steps             []*pb.WorkflowStep
		status            string
		durationMs        int64
	}{
		{
			name: "Data Pipeline", triggerType: "scheduled",
			steps: []*pb.WorkflowStep{
				{Name: "Ingest", Type: "extract", Order: 1, Config: map[string]string{"source": "s3"}},
				{Name: "Transform", Type: "process", Order: 2, Config: map[string]string{"format": "parquet"}},
				{Name: "Load", Type: "load", Order: 3, Config: map[string]string{"target": "warehouse"}},
			},
			status: "active", durationMs: 3450,
		},
		{
			name: "Compliance Scan", triggerType: "event",
			steps: []*pb.WorkflowStep{
				{Name: "Scan Assets", Type: "discovery", Order: 1, Config: map[string]string{"scope": "all"}},
				{Name: "Evaluate Rules", Type: "evaluation", Order: 2, Config: map[string]string{"policy": "default"}},
				{Name: "Generate Report", Type: "report", Order: 3, Config: map[string]string{"format": "pdf"}},
			},
			status: "active", durationMs: 5820,
		},
		{
			name: "Risk Assessment", triggerType: "manual",
			steps: []*pb.WorkflowStep{
				{Name: "Collect Data", Type: "gather", Order: 1, Config: map[string]string{"sources": "all"}},
				{Name: "Score Risks", Type: "analysis", Order: 2, Config: map[string]string{"model": "risk-v2"}},
				{Name: "Recommend Actions", Type: "decision", Order: 3, Config: map[string]string{"auto_remediate": "false"}},
			},
			status: "active", durationMs: 2200,
		},
		{
			name: "Agent Orchestration", triggerType: "api",
			steps: []*pb.WorkflowStep{
				{Name: "Select Agents", Type: "selection", Order: 1, Config: map[string]string{"strategy": "round-robin"}},
				{Name: "Assign Tasks", Type: "assignment", Order: 2, Config: map[string]string{"parallel": "true"}},
				{Name: "Collect Results", Type: "aggregation", Order: 3, Config: map[string]string{"timeout": "30s"}},
			},
			status: "active", durationMs: 1800,
		},
		{
			name: "Model Evaluation", triggerType: "scheduled",
			steps: []*pb.WorkflowStep{
				{Name: "Load Test Set", Type: "data", Order: 1, Config: map[string]string{"size": "1000"}},
				{Name: "Run Inference", Type: "inference", Order: 2, Config: map[string]string{"batch": "50"}},
				{Name: "Compute Metrics", Type: "evaluation", Order: 3, Config: map[string]string{"metrics": "accuracy,f1"}},
			},
			status: "active", durationMs: 15000,
		},
		{
			name: "Prompt Optimization", triggerType: "event",
			steps: []*pb.WorkflowStep{
				{Name: "Analyze Prompts", Type: "analysis", Order: 1, Config: map[string]string{"threshold": "0.8"}},
				{Name: "Generate Variants", Type: "generation", Order: 2, Config: map[string]string{"count": "5"}},
				{Name: "A/B Test", Type: "testing", Order: 3, Config: map[string]string{"samples": "500"}},
			},
			status: "active", durationMs: 8900,
		},
		{
			name: "Data Quality Check", triggerType: "scheduled",
			steps: []*pb.WorkflowStep{
				{Name: "Profile Data", Type: "profiling", Order: 1, Config: map[string]string{"depth": "full"}},
				{Name: "Validate Rules", Type: "validation", Order: 2, Config: map[string]string{"rules": "quality_v2"}},
				{Name: "Report Anomalies", Type: "reporting", Order: 3, Config: map[string]string{"severity": "all"}},
			},
			status: "inactive", durationMs: 4100,
		},
		{
			name: "Model Deployment", triggerType: "api",
			steps: []*pb.WorkflowStep{
				{Name: "Validate Model", Type: "validation", Order: 1, Config: map[string]string{"checks": "all"}},
				{Name: "Containerize", Type: "build", Order: 2, Config: map[string]string{"registry": "ecr"}},
				{Name: "Rollout", Type: "deploy", Order: 3, Config: map[string]string{"strategy": "blue-green"}},
			},
			status: "active", durationMs: 32000,
		},
		{
			name: "Cost Analysis", triggerType: "scheduled",
			steps: []*pb.WorkflowStep{
				{Name: "Collect Usage", Type: "aggregate", Order: 1, Config: map[string]string{"period": "daily"}},
				{Name: "Compute Costs", Type: "calculate", Order: 2, Config: map[string]string{"currency": "USD"}},
				{Name: "Generate Invoice", Type: "report", Order: 3, Config: map[string]string{"format": "csv"}},
			},
			status: "active", durationMs: 1900,
		},
		{
			name: "Security Incident Response", triggerType: "event",
			steps: []*pb.WorkflowStep{
				{Name: "Triage Alert", Type: "analysis", Order: 1, Config: map[string]string{"severity": "critical"}},
				{Name: "Contain Threat", Type: "action", Order: 2, Config: map[string]string{"auto_block": "true"}},
				{Name: "Post-Incident Review", Type: "review", Order: 3, Config: map[string]string{"notify": "security-team"}},
			},
			status: "active", durationMs: 7500,
		},
	}
	for i, e := range entries {
		id := fmt.Sprintf("wf-%08x", i+1)
		s.workflows[id] = &pb.Workflow{
			Id:          id,
			Name:        e.name,
			Status:      e.status,
			TriggerType: e.triggerType,
			Steps:       e.steps,
			LastRun:     time.Now().Add(-time.Duration(randInt(168)) * time.Hour).Format(time.RFC3339),
			DurationMs:  e.durationMs,
			CreatedAt:   time.Now().Add(-time.Duration(randInt(720)) * time.Hour).Format(time.RFC3339),
		}
	}
}

func (s *MemoryStore) ListWorkflows() []*pb.Workflow {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []*pb.Workflow
	for _, w := range s.workflows {
		out = append(out, w)
	}
	return out
}

func (s *MemoryStore) GetWorkflow(id string) *pb.Workflow {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.workflows[id]
}

func (s *MemoryStore) TriggerWorkflow(id string) *pb.TriggerWorkflowResponse {
	s.mu.RLock()
	wf, ok := s.workflows[id]
	s.mu.RUnlock()
	if !ok {
		return &pb.TriggerWorkflowResponse{
			RunId:   "",
			Status:  "failed",
			Message: "workflow not found",
		}
	}
	return &pb.TriggerWorkflowResponse{
		RunId:   fmt.Sprintf("run-%08x", randInt(1000000)),
		Status:  "triggered",
		Message: fmt.Sprintf("Workflow '%s' triggered successfully", wf.Name),
	}
}

func (s *MemoryStore) Health() *pb.WorkflowHealthCheckResponse {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return &pb.WorkflowHealthCheckResponse{
		Status:         "ok",
		Service:        "workflow-runtime",
		WorkflowCount:  int32(len(s.workflows)),
	}
}

func randInt(max int) int {
	n := 1
	for i := 0; i < 3; i++ {
		n = (n*1103515245 + 12345) & 0x7fffffff
	}
	return n % max
}
