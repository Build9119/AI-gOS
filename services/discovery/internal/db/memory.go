package db

import (
	"fmt"
	"math/rand"
	"sync"
	"time"

	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type MemoryStore struct {
	mu          sync.RWMutex
	connectors  map[string]*pb.Connector
	results     []*pb.DiscoveryResult
	shadow      []*pb.DiscoveryResult
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{
		connectors: make(map[string]*pb.Connector),
	}
}

func (s *MemoryStore) Seed() {
	providers := []struct{ name, provider string }{
		{"OpenAI Scanner", "OpenAI"}, {"Azure OpenAI", "Azure"}, {"AWS Bedrock", "AWS"},
		{"GitHub Scanner", "GitHub"}, {"M365 Copilot", "Microsoft 365"}, {"Slack AI", "Slack"},
		{"Snowflake", "Snowflake"}, {"Databricks", "Databricks"},
	}
	for i, p := range providers {
		id := fmt.Sprintf("conn-%08x", i+1)
		s.connectors[id] = &pb.Connector{
			Id: id, Name: p.name, Provider: p.provider,
			Status: []string{"connected", "connected", "connected", "error", "connected"}[i%5],
			LastScan: time.Now().Add(-time.Duration(rand.Intn(72))*time.Hour).Format(time.RFC3339),
			AssetsFound: int32(rand.Intn(25) + 3), IsActive: i%5 != 3,
		}
	}
	// Seed discovery results
	types := []string{"LLM", "Chatbot", "Agent", "Copilot", "Prompt Lib", "MCP Server", "Vector DB", "Pipeline"}
	sources := []string{"OpenAI", "GitHub", "Azure", "AWS", "M365", "Slack"}
	for i := 0; i < 15; i++ {
		s.results = append(s.results, &pb.DiscoveryResult{
			Id: fmt.Sprintf("dr-%08x", i+1),
			AssetName: fmt.Sprintf("%s-%s",
				[]string{"Atlas", "Nova", "Shadow", "Ghost", "Phantom", "Echo", "Flux"}[i%7],
				types[i%len(types)]),
			AssetType:     types[i%len(types)],
			Source:        sources[i%len(sources)],
			DiscoveredBy:  "auto-scan",
			RiskScore:     float64(rand.Intn(80)+10),
			Status:        []string{"new", "known", "shadow", "shadow", "known"}[i%5],
			DiscoveredAt:  time.Now().Add(-time.Duration(rand.Intn(168))*time.Hour).Format(time.RFC3339),
		})
		if []string{"new", "shadow", "shadow", "known"}[i%4] == "shadow" {
			s.shadow = append(s.shadow, s.results[len(s.results)-1])
		}
	}
}

func (s *MemoryStore) RunDiscovery(connectorId string, scanTypes []string) *pb.RunDiscoveryResponse {
	return &pb.RunDiscoveryResponse{
		JobId:      fmt.Sprintf("job-%08x", rand.Int()),
		AssetsFound: int32(rand.Intn(20) + 5),
		ShadowCount: int32(rand.Intn(5)),
		Status:     "completed",
	}
}

func (s *MemoryStore) ListConnectors() []*pb.Connector {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []*pb.Connector
	for _, c := range s.connectors {
		out = append(out, c)
	}
	return out
}

func (s *MemoryStore) GetResults(source, status string) ([]*pb.DiscoveryResult, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []*pb.DiscoveryResult
	for _, r := range s.results {
		if source != "" && r.Source != source { continue }
		if status != "" && r.Status != status { continue }
		out = append(out, r)
	}
	return out, len(out)
}

func (s *MemoryStore) GetShadowAI() ([]*pb.DiscoveryResult, map[string]int32) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	deptMap := map[string]int32{"Engineering": 3, "Marketing": 2, "Finance": 1, "HR": 1}
	return s.shadow, deptMap
}
