package db

import (
	"fmt"
	"math/rand"
	"sync"
	"time"

	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type MemoryStore struct {
	mu      sync.RWMutex
	threats []*pb.ThreatEvent
}

func NewMemoryStore() *MemoryStore { return &MemoryStore{} }

func (s *MemoryStore) Seed() {
	types := []string{"prompt_injection", "data_leakage", "jailbreak", "abuse", "model_extraction"}
	severities := []string{"critical", "high", "medium", "low"}
	statuses := []string{"open", "investigating", "resolved", "false-positive"}
	sources := []string{"External API", "User Prompt", "Agent Output", "Model Response"}

	for i := 0; i < 15; i++ {
		s.threats = append(s.threats, &pb.ThreatEvent{
			Id:          fmt.Sprintf("thr-%08x", i+1),
			Type:        types[i%len(types)],
			Severity:    severities[i%len(severities)],
			Status:      statuses[i%len(statuses)],
			Source:      sources[i%len(sources)],
			AssetId:     fmt.Sprintf("ai-%08x", i+1),
			UserId:      fmt.Sprintf("user-%d", i%5+1),
			Description: fmt.Sprintf("%s attempt detected on asset %d", types[i%len(types)], i+1),
			DetectedAt:  time.Now().Add(-time.Duration(rand.Intn(168))*time.Hour).Format(time.RFC3339),
			Mitigated:   i%3 == 0,
		})
	}
}

func (s *MemoryStore) CheckPrompt(req *pb.CheckPromptRequest) *pb.CheckPromptResponse {
	risk := rand.Float64() * 100
	blocked := risk > 75
	var flags []string
	if risk > 60 { flags = append(flags, "suspicious_pattern") }
	if risk > 80 { flags = append(flags, "prompt_injection") }
	if rand.Float64() > 0.7 { flags = append(flags, "pii_detected") }
	return &pb.CheckPromptResponse{
		Blocked: blocked, RiskScore: float64(int(risk*10))/10,
		Flags: flags, Decision: map[bool]string{true: "block", false: "allow"}[blocked],
		Reason: fmt.Sprintf("Risk score %.1f — %s", risk, map[bool]string{true: "blocked by security policy", false: "passed all checks"}[blocked]),
	}
}

func (s *MemoryStore) CheckResponse(req *pb.CheckResponseRequest) *pb.CheckResponseResponse {
	risk := rand.Float64() * 100
	blocked := risk > 80
	var flags []string
	if risk > 70 { flags = append(flags, "data_leakage") }
	if rand.Float64() > 0.8 { flags = append(flags, "harmful_content") }
	return &pb.CheckResponseResponse{
		Blocked: blocked, RiskScore: float64(int(risk*10))/10,
		Flags: flags, Decision: map[bool]string{true: "block", false: "allow"}[blocked],
	}
}

func (s *MemoryStore) GetThreatSummary() *pb.ThreatSummaryResponse {
	s.mu.RLock()
	defer s.mu.RUnlock()
	summary := &pb.ThreatSummaryResponse{ByType: make(map[string]int32)}
	for _, t := range s.threats {
		if t.Severity == "critical" { summary.CriticalCount++ }
		if t.Severity == "high" { summary.HighCount++ }
		if t.Status == "open" { summary.OpenCount++ }
		summary.ByType[t.Type]++
	}
	summary.TotalThreats = int32(len(s.threats))
	summary.BlockedCount = int32(rand.Intn(20) + 10)
	return summary
}

func (s *MemoryStore) ListThreats(severity, status, threatType string) ([]*pb.ThreatEvent, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []*pb.ThreatEvent
	for _, t := range s.threats {
		if severity != "" && t.Severity != severity { continue }
		if status != "" && t.Status != status { continue }
		if threatType != "" && t.Type != threatType { continue }
		out = append(out, t)
	}
	return out, len(out)
}
