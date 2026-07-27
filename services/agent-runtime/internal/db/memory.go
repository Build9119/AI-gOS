package db

import (
	"fmt"
	"math/rand"
	"sync"
	"time"
)

type Agent struct {
	ID          string   `json:"id"`
	Name        string   `json:"name"`
	Type        string   `json:"type"`
	Model       string   `json:"model"`
	Status      string   `json:"status"`
	MemoryType  string   `json:"memory_type"`
	Tools       []string `json:"tools"`
	Replicas    int      `json:"replicas"`
	CreatedAt   string   `json:"created_at"`
	LastActive  string   `json:"last_active"`
}

type MemoryStore struct {
	mu     sync.RWMutex
	agents map[string]*Agent
}

func NewMemoryStore() *MemoryStore {
	s := &MemoryStore{agents: make(map[string]*Agent)}
	s.Seed()
	return s
}

func (s *MemoryStore) Seed() {
	entries := []struct{ name, atype, model, status string; tools []string }{
		{"Titan-Search", "search", "GPT-4o", "running", []string{"WebSearch", "WebScrape", "Summarize"}},
		{"Spark-Chat", "conversation", "Claude-3.5", "running", []string{"Chat", "Context", "Memory"}},
		{"Quantum-Analysis", "analysis", "Gemini-Ultra", "running", []string{"DataAnalysis", "Chart", "Report"}},
		{"Fusion-Code", "coding", "GPT-4o", "running", []string{"CodeGen", "Review", "Debug"}},
		{"Stream-Data", "data", "Llama-3.1", "running", []string{"Extract", "Transform", "Load"}},
		{"Pulse-Monitor", "monitoring", "Claude-3.5", "running", []string{"Watch", "Alert", "Log"}},
		{"Beacon-Alert", "security", "GPT-4o", "error", []string{"Detect", "Analyze", "Respond"}},
		{"Vertex-Compute", "compute", "Mistral-Large", "stopped", []string{"Calculate", "Optimize", "Predict"}},
	}
	for i, e := range entries {
		id := fmt.Sprintf("agt-%08x", i+1)
		s.agents[id] = &Agent{
			ID: id, Name: e.name, Type: e.atype, Model: e.model,
			Status: e.status, MemoryType: "vector", Tools: e.tools,
			Replicas: 1, CreatedAt: time.Now().Add(-time.Duration(rand.Intn(720))*time.Hour).Format(time.RFC3339),
			LastActive: time.Now().Add(-time.Duration(rand.Intn(60))*time.Minute).Format(time.RFC3339),
		}
	}
}

func (s *MemoryStore) List() []*Agent {
	s.mu.RLock(); defer s.mu.RUnlock()
	var out []*Agent
	for _, a := range s.agents { out = append(out, a) }
	return out
}

func (s *MemoryStore) Get(id string) (*Agent, bool) {
	s.mu.RLock(); defer s.mu.RUnlock()
	a, ok := s.agents[id]; return a, ok
}

func (s *MemoryStore) Deploy(name, atype, model string) *Agent {
	s.mu.Lock(); defer s.mu.Unlock()
	id := fmt.Sprintf("agt-%08x", len(s.agents)+1)
	a := &Agent{ID: id, Name: name, Type: atype, Model: model, Status: "running", MemoryType: "vector", Replicas: 1, CreatedAt: time.Now().Format(time.RFC3339)}
	s.agents[id] = a; return a
}

func (s *MemoryStore) Remove(id string) bool {
	s.mu.Lock(); defer s.mu.Unlock()
	_, ok := s.agents[id]; if !ok { return false }
	delete(s.agents, id); return true
}

func (s *MemoryStore) SetStatus(id, status string) *Agent {
	s.mu.Lock(); defer s.mu.Unlock()
	if a, ok := s.agents[id]; ok { a.Status = status; return a }
	return nil
}

func (s *MemoryStore) Health() map[string]interface{} {
	s.mu.RLock(); defer s.mu.RUnlock()
	var running, stopped, errCount int
	for _, a := range s.agents {
		switch a.Status { case "running": running++; case "stopped": stopped++; case "error": errCount++ }
	}
	return map[string]interface{}{"total": len(s.agents), "running": running, "stopped": stopped, "error": errCount, "uptime_seconds": time.Now().Unix() % 86400}
}
