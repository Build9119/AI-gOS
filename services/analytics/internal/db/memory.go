package db

import (
	"math/rand"
	"sync"
	"time"
)

type MemoryStore struct {
	mu sync.RWMutex
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{}
}

func (s *MemoryStore) Seed() {}

func (s *MemoryStore) GetCostAnalytics() map[string]interface{} {
	byDept := []map[string]interface{}{
		{"department": "Engineering", "monthly": 42500.0, "trend": "+5.2%", "models": 8, "tokens": 125000000},
		{"department": "Marketing", "monthly": 18200.0, "trend": "+12.1%", "models": 4, "tokens": 52000000},
		{"department": "Finance", "monthly": 31500.0, "trend": "+3.4%", "models": 6, "tokens": 87000000},
		{"department": "HR", "monthly": 8900.0, "trend": "+1.8%", "models": 2, "tokens": 18000000},
		{"department": "Operations", "monthly": 22300.0, "trend": "+8.7%", "models": 5, "tokens": 64000000},
	}
	return map[string]interface{}{
		"total_monthly_spend": 123400.0,
		"total_annual_proj":   1480800.0,
		"cost_trend":          "+6.2%",
		"by_department":       byDept,
	}
}

func (s *MemoryStore) GetPerformance() map[string]interface{} {
	latencies := make([]map[string]interface{}, 24)
	for i := 0; i < 24; i++ {
		latencies[i] = map[string]interface{}{
			"hour":         i,
			"avg_latency":  120 + rand.Float64()*180,
			"p95_latency":  250 + rand.Float64()*350,
			"p99_latency":  500 + rand.Float64()*800,
			"throughput":   1000 + rand.Float64()*3000,
			"error_rate":   rand.Float64() * 2.5,
		}
	}
	return map[string]interface{}{
		"overall_p95_ms":     400 + rand.Float64()*100,
		"overall_avg_ms":     200 + rand.Float64()*50,
		"uptime":             99.97,
		"sla_compliance":     99.92,
		"latency_by_hour":    latencies,
		"top_slowest_models": []string{"llama-3.1-70b", "gpt-4o", "claude-3.5-sonnet"},
	}
}

func (s *MemoryStore) GetQualityScores() map[string]interface{} {
	models := []map[string]interface{}{
		{"model": "GPT-4o", "accuracy": 94.2, "hallucination": 1.2, "coherence": 96.8, "bias_score": 2.1, "toxicity": 0.3},
		{"model": "Claude-3.5", "accuracy": 95.1, "hallucination": 0.8, "coherence": 97.2, "bias_score": 1.8, "toxicity": 0.2},
		{"model": "Gemini-Ultra", "accuracy": 92.8, "hallucination": 1.5, "coherence": 94.5, "bias_score": 2.5, "toxicity": 0.4},
		{"model": "Llama-3.1-70b", "accuracy": 91.5, "hallucination": 2.1, "coherence": 93.0, "bias_score": 3.0, "toxicity": 0.6},
		{"model": "Mistral-Large", "accuracy": 90.8, "hallucination": 2.3, "coherence": 92.1, "bias_score": 2.8, "toxicity": 0.5},
	}
	return map[string]interface{}{
		"overall_quality_score": 93.5,
		"top_performer":         "Claude-3.5",
		"models":                models,
		"evaluations_run":       1247,
		"evaluation_categories": []string{"factual_accuracy", "hallucination", "coherence", "bias_fairness", "toxicity"},
	}
}

func (s *MemoryStore) GetROI() map[string]interface{} {
	byDept := []map[string]interface{}{
		{"department": "Engineering", "investment": 510000.0, "savings": 890000.0, "productivity_gain": 42.0, "roi_percent": 74.5},
		{"department": "Marketing", "investment": 218400.0, "savings": 350000.0, "productivity_gain": 28.0, "roi_percent": 60.3},
		{"department": "Finance", "investment": 378000.0, "savings": 620000.0, "productivity_gain": 35.0, "roi_percent": 64.0},
		{"department": "Operations", "investment": 267600.0, "savings": 410000.0, "productivity_gain": 31.0, "roi_percent": 53.2},
	}
	return map[string]interface{}{
		"total_investment":      1374000.0,
		"total_annual_savings":  2270000.0,
		"overall_roi_percent":   65.2,
		"payback_months":        7.3,
		"productivity_gain_avg": 34.0,
		"by_department":         byDept,
		"monthly_trend": []map[string]interface{}{
			{"month": "Jan", "cost": 85000, "value": 120000, "roi": 41.2},
			{"month": "Feb", "cost": 92000, "value": 140000, "roi": 52.2},
			{"month": "Mar", "cost": 98000, "value": 165000, "roi": 68.4},
			{"month": "Apr", "cost": 105000, "value": 178000, "roi": 69.5},
			{"month": "May", "cost": 112000, "value": 195000, "roi": 74.1},
			{"month": "Jun", "cost": 118000, "value": 210000, "roi": 78.0},
		},
	}
}

func (s *MemoryStore) GetDashboardSummary() map[string]interface{} {
	return map[string]interface{}{
		"total_monthly_cost": 123400.0,
		"cost_trend":         "+6.2%",
		"avg_latency":        215.0,
		"throughput":         2850,
		"quality_score":      93.5,
		"avg_roi":            65.2,
		"total_tokens":       346000000,
		"active_models":      12,
		"last_updated":       time.Now().Format(time.RFC3339),
	}
}
