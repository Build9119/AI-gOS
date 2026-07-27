package db

import (
	"fmt"
	"math/rand"
	"strings"
	"sync"
	"time"

	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type MemoryStore struct {
	mu     sync.RWMutex
	assets map[string]*pb.AIAsset
	agents map[string]*pb.AIAgent
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{
		assets: make(map[string]*pb.AIAsset),
		agents: make(map[string]*pb.AIAgent),
	}
}

func (s *MemoryStore) Seed() {
	departments := []string{"Engineering", "Marketing", "Finance", "HR", "Operations", "Legal", "Product"}
	types := []string{"LLM", "Chatbot", "AI Agent", "Copilot", "Recommendation Engine", "Classification Model", "Analytics AI", "Search AI", "Code Assistant", "Document AI", "Vision AI"}
	owners := []string{"Alice Chen", "Bob Martinez", "Carol Smith", "David Kim", "Eva Johansson"}
	names := []string{"Atlas", "Nova", "Aurora", "Odin", "Vega", "Sage", "Luna", "Aether", "Pulse", "Clarity", "Zephyr", "Orion", "Helix", "Nexus", "Prime", "Dynamo", "Cortex", "Flux", "Zenith", "Echo"}
	statuses := []string{"active", "active", "active", "paused", "review"}

	for i, name := range names {
		aid := fmt.Sprintf("ai-%08x", i+1)
		assetType := types[i%len(types)]
		prefix := strings.Split(assetType, " ")[0]
		s.assets[aid] = &pb.AIAsset{
			Id:              aid,
			Name:            fmt.Sprintf("%s-%s", name, prefix),
			Type:            assetType,
			Description:     fmt.Sprintf("Enterprise AI system for %s", []string{"customer support", "code generation", "data analysis", "content creation", "fraud detection", "recommendation", "document processing"}[i%7]),
			Owner:           owners[i%len(owners)],
			Department:      departments[i%len(departments)],
			RiskScore:       float64(int((rand.Float64()*90+5)*10)) / 10,
			TrustScore:      float64(int((rand.Float64()*80+15)*10)) / 10,
			ComplianceScore: float64(int((rand.Float64()*80+15)*10)) / 10,
			Status:          statuses[i%len(statuses)],
			Version:         fmt.Sprintf("%d.%d.%d", 1+rand.Intn(4), rand.Intn(10), rand.Intn(20)),
			ModelType:       []string{"GPT-4", "Claude-3", "BERT-Large", "Codex", "Stable Diffusion", "RoBERTa"}[i%6],
			MonthlyCost:     float64(int((rand.Float64()*49500+500)*100)) / 100,
			TokensUsed:      int64(500000 + rand.Intn(50000000)),
			RequestsCount:   int64(10000 + rand.Intn(500000)),
			CreatedAt:       time.Now().Add(-time.Duration(rand.Intn(365))*24*time.Hour).Format(time.RFC3339),
			LastActive:      time.Now().Add(-time.Duration(rand.Intn(72))*time.Hour).Format(time.RFC3339),
		}
	}
}

func (s *MemoryStore) ListAssets(assetType, department, status, search string) ([]*pb.AIAsset, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var result []*pb.AIAsset
	for _, a := range s.assets {
		if assetType != "" && a.Type != assetType {
			continue
		}
		if department != "" && a.Department != department {
			continue
		}
		if status != "" && a.Status != status {
			continue
		}
		if search != "" && !strings.Contains(strings.ToLower(a.Name), strings.ToLower(search)) {
			continue
		}
		result = append(result, a)
	}
	return result, len(result)
}

func (s *MemoryStore) GetAsset(id string) (*pb.AIAsset, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	a, ok := s.assets[id]
	return a, ok
}

func (s *MemoryStore) CreateAsset(req *pb.CreateAssetRequest) *pb.AIAsset {
	s.mu.Lock()
	defer s.mu.Unlock()

	aid := fmt.Sprintf("ai-%08x", len(s.assets)+1)
	asset := &pb.AIAsset{
		Id:          aid,
		Name:        req.Name,
		Type:        req.Type,
		Description: req.Description,
		Owner:       req.Owner,
		Department:  req.Department,
		ModelType:   req.ModelType,
		Status:      "active",
		Version:     "1.0.0",
		CreatedAt:   time.Now().Format(time.RFC3339),
	}
	s.assets[aid] = asset
	return asset
}

func (s *MemoryStore) CreateAssetRaw(name, assetType, description, owner, department, modelType string) *pb.AIAsset {
	s.mu.Lock()
	defer s.mu.Unlock()

	aid := fmt.Sprintf("ai-%08x", len(s.assets)+1)
	asset := &pb.AIAsset{
		Id: aid, Name: name, Type: assetType, Description: description,
		Owner: owner, Department: department, ModelType: modelType,
		Status: "active", Version: "1.0.0",
		CreatedAt: time.Now().Format(time.RFC3339),
	}
	s.assets[aid] = asset
	return asset
}


func (s *MemoryStore) UpdateAsset(req *pb.UpdateAssetRequest) (*pb.AIAsset, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()

	a, ok := s.assets[req.Id]
	if !ok {
		return nil, false
	}
	if req.Name != "" {
		a.Name = req.Name
	}
	if req.Description != "" {
		a.Description = req.Description
	}
	if req.Owner != "" {
		a.Owner = req.Owner
	}
	if req.Status != "" {
		a.Status = req.Status
	}
	if req.MonthlyCost != 0 {
		a.MonthlyCost = req.MonthlyCost
	}
	return a, true
}

func (s *MemoryStore) DeleteAsset(id string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	_, ok := s.assets[id]
	if !ok {
		return false
	}
	delete(s.assets, id)
	return true
}

func (s *MemoryStore) ListAgents(status string) ([]*pb.AIAgent, int) {
	return nil, 0
}

func (s *MemoryStore) GetStats() *pb.AssetStatsResponse {
	s.mu.RLock()
	defer s.mu.RUnlock()

	total := len(s.assets)
	var active int
	var totalRisk, totalTrust, totalSpend float64

	for _, a := range s.assets {
		if a.Status == "active" {
			active++
		}
		totalRisk += a.RiskScore
		totalTrust += a.TrustScore
		totalSpend += a.MonthlyCost
	}

	if total == 0 {
		return &pb.AssetStatsResponse{}
	}

	return &pb.AssetStatsResponse{
		TotalAssets:       int32(total),
		ActiveAssets:      int32(active),
		AvgRiskScore:      float64(int(totalRisk/float64(total)*10)) / 10,
		AvgTrustScore:     float64(int(totalTrust/float64(total)*10)) / 10,
		TotalMonthlySpend: float64(int(totalSpend*100)) / 100,
		ShadowAiCount:     7,
		TotalAgents:       12,
		ActiveAgents:      8,
	}
}
