package db

import (
	"fmt"
	"math/rand"
	"sync"

	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type MemoryStore struct {
	mu       sync.RWMutex
	policies map[string]*pb.Policy
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{policies: make(map[string]*pb.Policy)}
}

func (s *MemoryStore) Seed() {
	entries := []struct {
		name, framework, severity, status string
		triggers                          []string
	}{
		{"AI Ethics & Fairness", "ISO 42001", "high", "active", []string{"New Asset", "Anomaly Score > 80"}},
		{"Data Privacy Protection", "GDPR", "critical", "active", []string{"Data Export", "PII Detected"}},
		{"Model Security Standards", "NIST AI RMF", "high", "active", []string{"Model Update", "API Change"}},
		{"Output Guardrails", "EU AI Act", "medium", "active", []string{"Response Generated", "User Report"}},
		{"Access Control Policy", "SOC 2", "low", "draft", []string{"New User", "Role Change"}},
		{"Bias Mitigation", "ISO 42001", "high", "active", []string{"Training Run", "Eval Complete"}},
		{"Shadow AI Prevention", "CCPA", "medium", "active", []string{"Unapproved API", "New Endpoint"}},
		{"ISMS Access Control", "ISO 27001", "high", "active", []string{"New User", "Role Change", "API Change"}},
		{"Logging & Monitoring", "NIST CSF", "medium", "active", []string{"Telemetry Gap", "Anomaly Score > 70"}},
		{"PHI Processing Safeguards", "HIPAA", "critical", "active", []string{"PHI Detected", "Data Export"}},
		{"Cardholder Data Protection", "PCI DSS", "critical", "active", []string{"Card Data Detected", "Transaction Event"}},
		{"India DPDP Consent & Rights", "DPDP Act", "medium", "active", []string{"Data Export", "PII Detected", "New User"}},
	}
	for i, e := range entries {
		id := fmt.Sprintf("pol-%08x", i+1)
		s.policies[id] = &pb.Policy{
			Id: id, Name: e.name, Framework: e.framework, Severity: e.severity,
			Status: e.status, Triggers: e.triggers, AffectedAssets: int32(rand.Intn(10) + 1),
		}
	}
}

func (s *MemoryStore) Evaluate(assetId, action string, ctx map[string]string) (*pb.EvaluateResponse, error) {
	riskScore := rand.Float64() * 100
	allowed := riskScore < 70
	var matched []string
	for _, p := range s.policies {
		if p.Status == "active" {
			matched = append(matched, p.Name)
		}
	}
	return &pb.EvaluateResponse{
		Allowed: allowed, MatchedPolicies: matched,
		Decision: map[bool]string{true: "allow", false: "deny"}[allowed],
		Reason:   fmt.Sprintf("Risk score %.1f — %s", riskScore, map[bool]string{true: "within acceptable range", false: "exceeds threshold"}[allowed]),
	}, nil
}

func (s *MemoryStore) ListPolicies() ([]*pb.Policy, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []*pb.Policy
	for _, p := range s.policies {
		out = append(out, p)
	}
	return out, len(out)
}
