package db

import (
	"fmt"
	"sync"
	"time"

	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type MemoryStore struct {
	mu     sync.RWMutex
	models map[string]*pb.Model
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{
		models: make(map[string]*pb.Model),
	}
}

func (s *MemoryStore) Seed() {
	entries := []struct {
		name, provider, version, status string
		latencyP50, costPerToken        float64
		contextWindow                   int32
	}{
		{"GPT-4", "OpenAI", "gpt-4-turbo-2024-11", "active", 1.2, 0.03, 128000},
		{"GPT-4o", "OpenAI", "gpt-4o-2024-08", "active", 0.9, 0.015, 128000},
		{"Claude-3", "Anthropic", "claude-3-opus-20240229", "active", 1.5, 0.015, 200000},
		{"Claude-3-Sonnet", "Anthropic", "claude-3-sonnet-20240229", "active", 0.8, 0.003, 200000},
		{"Gemini-Ultra", "Google", "gemini-1.5-ultra", "active", 1.1, 0.02, 1000000},
		{"Gemini-Pro", "Google", "gemini-1.5-pro", "active", 0.7, 0.005, 1000000},
		{"Llama-3", "Meta", "llama-3.1-405b", "active", 2.1, 0.006, 131072},
		{"Mistral-Large", "Mistral", "mistral-large-2407", "active", 1.4, 0.004, 128000},
		{"Command-R+", "Cohere", "command-r-plus-202408", "active", 1.6, 0.005, 131072},
		{"DBRX-Instruct", "Databricks", "dbrx-instruct-202405", "active", 1.8, 0.012, 131072},
	}
	statuses := []string{"active", "active", "active", "active", "active", "active", "active", "active", "deprecated", "active"}
	for i, e := range entries {
		id := fmt.Sprintf("model-%08x", i+1)
		s.models[id] = &pb.Model{
			Id:            id,
			Name:          e.name,
			Provider:      e.provider,
			Version:       e.version,
			Status:        statuses[i],
			LatencyP50:    e.latencyP50,
			CostPerToken:  e.costPerToken,
			ContextWindow: e.contextWindow,
			CreatedAt:     time.Now().Add(-time.Duration(randInt(360)) * time.Hour).Format(time.RFC3339),
		}
	}
}

func (s *MemoryStore) ListModels() []*pb.Model {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []*pb.Model
	for _, m := range s.models {
		out = append(out, m)
	}
	return out
}

func (s *MemoryStore) GetModel(id string) *pb.Model {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.models[id]
}

func (s *MemoryStore) DeployModel(req *pb.DeployModelRequest) *pb.Model {
	s.mu.Lock()
	defer s.mu.Unlock()
	id := fmt.Sprintf("model-%08x", len(s.models)+1)
	model := &pb.Model{
		Id:       id,
		Name:     req.Name,
		Provider: req.Provider,
		Version:  req.Version,
		Status:   req.Status,
		LatencyP50:    1.0,
		CostPerToken:  0.01,
		ContextWindow: 128000,
		CreatedAt:     time.Now().Format(time.RFC3339),
	}
	if model.Status == "" {
		model.Status = "active"
	}
	s.models[id] = model
	return model
}

func (s *MemoryStore) Health() *pb.ModelHealthCheckResponse {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return &pb.ModelHealthCheckResponse{
		Status:      "ok",
		Service:     "model-runtime",
		ModelCount:  int32(len(s.models)),
	}
}

func randInt(max int) int {
	n := 1
	for i := 0; i < 3; i++ {
		n = (n*1103515245 + 12345) & 0x7fffffff
	}
	return n % max
}
