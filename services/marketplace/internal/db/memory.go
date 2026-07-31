package db

import (
	"sync"
	"time"
)

type CatalogAgent struct {
	ID           string   `json:"id"`
	Name         string   `json:"name"`
	Description  string   `json:"description"`
	Category     string   `json:"category"`
	Version      string   `json:"version"`
	Author       string   `json:"author"`
	Downloads    int      `json:"downloads"`
	Rating       float64  `json:"rating"`
	Tags         []string `json:"tags"`
	Compliance   []string `json:"compliance"`
	PublishedAt  string   `json:"published_at"`
}

type CatalogModel struct {
	ID           string   `json:"id"`
	Name         string   `json:"name"`
	Provider     string   `json:"provider"`
	Category     string   `json:"category"`
	Version      string   `json:"version"`
	CostPer1K    float64  `json:"cost_per_1k"`
	LatencyP95   float64  `json:"latency_p95"`
	ContextLen   int      `json:"context_length"`
	Capabilities []string `json:"capabilities"`
	Rating       float64  `json:"rating"`
	Downloads    int      `json:"downloads"`
}

type Integration struct {
	ID          string   `json:"id"`
	Name        string   `json:"name"`
	Type        string   `json:"type"`
	Category    string   `json:"category"`
	Version     string   `json:"version"`
	Status      string   `json:"status"`
	Description string   `json:"description"`
	Docs        string   `json:"docs"`
}

type MemoryStore struct {
	mu           sync.RWMutex
	agents       map[string]*CatalogAgent
	models       map[string]*CatalogModel
	integrations map[string]*Integration
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{
		agents:       make(map[string]*CatalogAgent),
		models:       make(map[string]*CatalogModel),
		integrations: make(map[string]*Integration),
	}
}

func (s *MemoryStore) Seed() {
	s.agents["agt-001"] = &CatalogAgent{
		ID: "agt-001", Name: "Titan-Search", Description: "Enterprise search agent with RAG capabilities",
		Category: "search", Version: "2.1.0", Author: "AI-GOS Labs",
		Downloads: 15420, Rating: 4.8, Tags: []string{"search", "rag", "enterprise"},
		Compliance: []string{"SOC 2", "ISO 42001"}, PublishedAt: "2026-01-15",
	}
	s.agents["agt-002"] = &CatalogAgent{
		ID: "agt-002", Name: "Spark-Chat", Description: "Conversational agent with multi-turn dialogue",
		Category: "conversation", Version: "3.0.0", Author: "AI-GOS Labs",
		Downloads: 28300, Rating: 4.6, Tags: []string{"chat", "conversation", "support"},
		Compliance: []string{"SOC 2"}, PublishedAt: "2026-02-01",
	}
	s.agents["agt-003"] = &CatalogAgent{
		ID: "agt-003", Name: "Quantum-Analysis", Description: "Data analysis and visualization agent",
		Category: "analytics", Version: "1.5.0", Author: "AI-GOS Labs",
		Downloads: 8910, Rating: 4.4, Tags: []string{"analytics", "visualization", "data"},
		Compliance: []string{"SOC 2", "ISO 42001", "GDPR"}, PublishedAt: "2026-03-10",
	}
	s.agents["agt-004"] = &CatalogAgent{
		ID: "agt-004", Name: "Sentinel", Description: "Security monitoring and threat detection agent",
		Category: "security", Version: "1.0.0", Author: "AI-GOS Security",
		Downloads: 12300, Rating: 4.9, Tags: []string{"security", "monitoring", "threat"},
		Compliance: []string{"SOC 2", "ISO 27001"}, PublishedAt: "2026-04-20",
	}
	s.agents["agt-005"] = &CatalogAgent{
		ID: "agt-005", Name: "CodeForge", Description: "Code generation and review assistant",
		Category: "developer", Version: "2.0.0", Author: "AI-GOS Labs",
		Downloads: 19800, Rating: 4.5, Tags: []string{"code", "developer", "review"},
		Compliance: []string{}, PublishedAt: "2026-02-15",
	}

	s.models["mdl-001"] = &CatalogModel{
		ID: "mdl-001", Name: "GPT-4o", Provider: "OpenAI",
		Category: "llm", Version: "2026-05", CostPer1K: 0.01,
		LatencyP95: 850, ContextLen: 128000,
		Capabilities: []string{"text", "vision", "code", "function_calling"},
		Rating: 4.8, Downloads: 45000,
	}
	s.models["mdl-002"] = &CatalogModel{
		ID: "mdl-002", Name: "Claude 3.5 Sonnet", Provider: "Anthropic",
		Category: "llm", Version: "2026-06", CostPer1K: 0.012,
		LatencyP95: 720, ContextLen: 200000,
		Capabilities: []string{"text", "code", "function_calling"},
		Rating: 4.7, Downloads: 38000,
	}
	s.models["mdl-003"] = &CatalogModel{
		ID: "mdl-003", Name: "Gemini Ultra", Provider: "Google",
		Category: "llm", Version: "1.5", CostPer1K: 0.008,
		LatencyP95: 950, ContextLen: 1000000,
		Capabilities: []string{"text", "vision", "multimodal"},
		Rating: 4.5, Downloads: 29000,
	}
	s.models["mdl-004"] = &CatalogModel{
		ID: "mdl-004", Name: "Llama 3.1 70B", Provider: "Meta",
		Category: "llm", Version: "3.1", CostPer1K: 0.002,
		LatencyP95: 1100, ContextLen: 128000,
		Capabilities: []string{"text", "code"},
		Rating: 4.3, Downloads: 52000,
	}
	s.models["mdl-005"] = &CatalogModel{
		ID: "mdl-005", Name: "Mistral Large", Provider: "Mistral AI",
		Category: "llm", Version: "2.0", CostPer1K: 0.003,
		LatencyP95: 800, ContextLen: 32000,
		Capabilities: []string{"text", "code", "multilingual"},
		Rating: 4.4, Downloads: 21000,
	}

	s.integrations["int-001"] = &Integration{
		ID: "int-001", Name: "OpenAI", Type: "ai_provider",
		Category: "llm", Version: "1.0", Status: "certified",
		Description: "OpenAI API integration for GPT-4, GPT-4o, and embeddings",
		Docs: "https://docs.ai-gos.io/connectors/openai",
	}
	s.integrations["int-002"] = &Integration{
		ID: "int-002", Name: "Anthropic", Type: "ai_provider",
		Category: "llm", Version: "1.0", Status: "certified",
		Description: "Anthropic Claude API integration",
		Docs: "https://docs.ai-gos.io/connectors/anthropic",
	}
	s.integrations["int-003"] = &Integration{
		ID: "int-003", Name: "Azure OpenAI", Type: "cloud",
		Category: "azure", Version: "2.0", Status: "certified",
		Description: "Azure OpenAI Service with managed identity",
		Docs: "https://docs.ai-gos.io/connectors/azure",
	}
	s.integrations["int-004"] = &Integration{
		ID: "int-004", Name: "Slack", Type: "saas",
		Category: "collaboration", Version: "1.2", Status: "certified",
		Description: "Slack bot and messaging integration",
		Docs: "https://docs.ai-gos.io/connectors/slack",
	}
}

func (s *MemoryStore) ListAgents() []*CatalogAgent {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*CatalogAgent, 0, len(s.agents))
	for _, a := range s.agents {
		result = append(result, a)
	}
	return result
}

func (s *MemoryStore) ListModels() []*CatalogModel {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*CatalogModel, 0, len(s.models))
	for _, m := range s.models {
		result = append(result, m)
	}
	return result
}

func (s *MemoryStore) ListIntegrations() []*Integration {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*Integration, 0, len(s.integrations))
	for _, i := range s.integrations {
		result = append(result, i)
	}
	return result
}

func (s *MemoryStore) GetPopular() map[string]interface{} {
	return map[string]interface{}{
		"top_agents": []string{"Titan-Search", "Spark-Chat", "CodeForge"},
		"top_models": []string{"Llama 3.1 70B", "GPT-4o", "Claude 3.5 Sonnet"},
		"trending":   []string{"Sentinel", "GPT-4o-mini", "Claude 3 Haiku"},
	}
}

func (s *MemoryStore) GetStats() map[string]interface{} {
	return map[string]interface{}{
		"total_agents":       len(s.agents),
		"total_models":       len(s.models),
		"total_integrations": len(s.integrations),
		"total_downloads":    123500,
		"certified_connectors": 4,
		"last_updated":         time.Now().Format(time.RFC3339),
	}
}
