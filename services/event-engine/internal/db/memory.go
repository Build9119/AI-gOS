package db

import (
	"fmt"
	"strings"
	"sync"
	"time"
)

type Event struct {
	ID        string                 `json:"id"`
	Type      string                 `json:"type"`
	Source    string                 `json:"source"`
	Subject   string                 `json:"subject"`
	Data      map[string]interface{} `json:"data"`
	Severity  string                 `json:"severity"`
	Status    string                 `json:"status"`
	Timestamp string                 `json:"timestamp"`
}

type EventRule struct {
	ID          string   `json:"id"`
	Name        string   `json:"name"`
	Description string   `json:"description"`
	EventType   string   `json:"event_type"`
	Condition   string   `json:"condition"`
	Actions     []string `json:"actions"`
	Enabled     bool     `json:"enabled"`
	Priority    int      `json:"priority"`
}

type Webhook struct {
	ID        string   `json:"id"`
	Name      string   `json:"name"`
	URL       string   `json:"url"`
	Events    []string `json:"events"`
	Secret    string   `json:"secret"`
	Status    string   `json:"status"`
	LastCall  string   `json:"last_call"`
	CreatedAt string   `json:"created_at"`
}

type MemoryStore struct {
	mu       sync.RWMutex
	events   map[string]*Event
	rules    map[string]*EventRule
	webhooks map[string]*Webhook
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{
		events:   make(map[string]*Event),
		rules:    make(map[string]*EventRule),
		webhooks: make(map[string]*Webhook),
	}
}

func (s *MemoryStore) Seed() {
	s.rules["rule-001"] = &EventRule{
		ID: "rule-001", Name: "High Severity Alert", Description: "Alert on critical events",
		EventType: "*", Condition: "severity == 'critical'",
		Actions: []string{"notify:slack:#ai-alerts", "email:security-team@ai-gos.io", "incident:create"},
		Enabled: true, Priority: 1,
	}
	s.rules["rule-002"] = &EventRule{
		ID: "rule-002", Name: "Policy Violation Escalation", Description: "Escalate policy violations",
		EventType: "policy.violation", Condition: "data.risk_score > 0.7",
		Actions: []string{"notify:email:compliance@ai-gos.io", "workflow:trigger:review"},
		Enabled: true, Priority: 2,
	}
	s.rules["rule-003"] = &EventRule{
		ID: "rule-003", Name: "Model Degradation", Description: "Detect model performance drops",
		EventType: "model.performance", Condition: "data.accuracy_drop > 0.05",
		Actions: []string{"notify:slack:#ml-ops", "workflow:trigger:rollback"},
		Enabled: true, Priority: 2,
	}
	s.rules["rule-004"] = &EventRule{
		ID: "rule-004", Name: "Cost Anomaly", Description: "Detect unusual spending patterns",
		EventType: "cost.anomaly", Condition: "data.cost_spike > 0.5",
		Actions: []string{"notify:email:finance@ai-gos.io", "notify:slack:#finops"},
		Enabled: false, Priority: 3,
	}

	s.webhooks["wh-001"] = &Webhook{
		ID: "wh-001", Name: "SIEM Integration", URL: "https://siem.internal.io/webhook/events",
		Events: []string{"security.threat", "policy.violation", "incident.created"},
		Secret: "whsec_***", Status: "active",
		LastCall: time.Now().Add(-5 * time.Minute).Format(time.RFC3339),
		CreatedAt: time.Now().Add(-90 * 24 * time.Hour).Format(time.RFC3339),
	}
	s.webhooks["wh-002"] = &Webhook{
		ID: "wh-002", Name: "PagerDuty", URL: "https://events.pagerduty.com/v2/enqueue",
		Events:  []string{"incident.created", "incident.acknowledged"},
		Secret:  "pd_***", Status: "active",
		LastCall: time.Now().Add(-2 * time.Hour).Format(time.RFC3339),
		CreatedAt: time.Now().Add(-60 * 24 * time.Hour).Format(time.RFC3339),
	}

	eventTypes := []string{"discovery.asset_found", "policy.violation", "security.threat", "model.deployed", "agent.started", "workflow.completed", "cost.anomaly", "audit.event"}
	severities := []string{"info", "info", "warning", "warning", "critical"}

	for i := 0; i < 25; i++ {
		id := fmt.Sprintf("evt-%04d", i+1)
		et := eventTypes[i%len(eventTypes)]
		s.events[id] = &Event{
			ID: id, Type: et, Source: et[:strings.Index(et, ".")],
			Subject: fmt.Sprintf("%s event #%d", et, i+1),
			Data:    map[string]interface{}{"index": i, "value": i * 100},
			Severity: severities[i%len(severities)],
			Status:   "processed",
			Timestamp: time.Now().Add(-time.Duration(i) * time.Hour).Format(time.RFC3339),
		}
	}
}

func (s *MemoryStore) ListEvents() []*Event {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*Event, 0, len(s.events))
	for _, e := range s.events {
		result = append(result, e)
	}
	return result
}

func (s *MemoryStore) GetEvent(id string) (*Event, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	e, ok := s.events[id]
	return e, ok
}

func (s *MemoryStore) ListRules() []*EventRule {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*EventRule, 0, len(s.rules))
	for _, r := range s.rules {
		result = append(result, r)
	}
	return result
}

func (s *MemoryStore) ListWebhooks() []*Webhook {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*Webhook, 0, len(s.webhooks))
	for _, w := range s.webhooks {
		result = append(result, w)
	}
	return result
}

func (s *MemoryStore) GetStats() map[string]interface{} {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return map[string]interface{}{
		"total_events":    len(s.events),
		"total_rules":     len(s.rules),
		"active_rules":    3,
		"total_webhooks":  len(s.webhooks),
		"events_last_hour": 42,
	}
}