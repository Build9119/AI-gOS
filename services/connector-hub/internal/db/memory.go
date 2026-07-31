package db

import (
	"fmt"
	"math/rand"
	"time"
)

// Connector represents an enterprise connector configuration.
type Connector struct {
	ID                string
	Name              string
	Provider          string
	Status            string // "connected", "disconnected", "pending", "error"
	IntegrationMethod string
	AssetsFound       int32
	LastScan          string // ISO datetime
	Category          string // "ai_provider", "cloud", "productivity", "devops", "data"
}

// DiscoveryResult represents an asset discovered during a connector scan.
type DiscoveryResult struct {
	ID           string
	AssetName    string
	AssetType    string // "LLM", "Chatbot", "Agent", "RAG Pipeline", "Vector DB", "Prompt Lib", "MCP Server", "Model"
	Source       string // name of connector
	RiskScore    float64
	DiscoveredAt string
}

// ShadowAIFinding represents an AI asset not in the approved inventory.
type ShadowAIFinding struct {
	ID         string
	Name       string
	Type       string
	Department string
	UserEmail  string
	RiskScore  float64
	DetectedAt string
}

// MemoryStore is an in-memory data store seeded with realistic data.
type MemoryStore struct {
	Connectors       []Connector
	DiscoveryResults []DiscoveryResult
	ShadowAI         []ShadowAIFinding
}

// NewMemoryStore creates a store and seeds it.
func NewMemoryStore() *MemoryStore {
	store := &MemoryStore{}
	store.Seed()
	return store
}

// Seed populates the store with realistic connector, discovery, and shadow AI data.
func (s *MemoryStore) Seed() {
	now := time.Now().UTC()
	recent := now.Add(-2 * time.Hour).Format(time.RFC3339)
	older := now.Add(-48 * time.Hour).Format(time.RFC3339)
	weekAgo := now.Add(-7 * 24 * time.Hour).Format(time.RFC3339)

	s.Connectors = []Connector{
		{ID: "conn-001", Name: "OpenAI", Provider: "OpenAI", Status: "connected", IntegrationMethod: "API Key Scan", AssetsFound: 12, LastScan: recent, Category: "ai_provider"},
		{ID: "conn-002", Name: "Anthropic", Provider: "Anthropic", Status: "connected", IntegrationMethod: "API Key Scan", AssetsFound: 5, LastScan: recent, Category: "ai_provider"},
		{ID: "conn-003", Name: "Gemini", Provider: "Google", Status: "connected", IntegrationMethod: "API Scan", AssetsFound: 3, LastScan: older, Category: "ai_provider"},
		{ID: "conn-004", Name: "Azure OpenAI", Provider: "Microsoft", Status: "connected", IntegrationMethod: "Cloud SDK", AssetsFound: 15, LastScan: recent, Category: "ai_provider"},
		{ID: "conn-005", Name: "AWS Bedrock", Provider: "Amazon", Status: "connected", IntegrationMethod: "Cloud SDK", AssetsFound: 10, LastScan: recent, Category: "ai_provider"},
		{ID: "conn-006", Name: "Google Vertex", Provider: "Google", Status: "connected", IntegrationMethod: "Cloud SDK", AssetsFound: 4, LastScan: older, Category: "ai_provider"},
		{ID: "conn-007", Name: "SAP", Provider: "SAP", Status: "disconnected", IntegrationMethod: "REST API", AssetsFound: 0, LastScan: weekAgo, Category: "productivity"},
		{ID: "conn-008", Name: "Salesforce", Provider: "Salesforce", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 8, LastScan: recent, Category: "productivity"},
		{ID: "conn-009", Name: "ServiceNow", Provider: "ServiceNow", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 6, LastScan: recent, Category: "productivity"},
		{ID: "conn-010", Name: "Microsoft 365", Provider: "Microsoft", Status: "connected", IntegrationMethod: "Graph API", AssetsFound: 20, LastScan: recent, Category: "productivity"},
		{ID: "conn-011", Name: "Slack", Provider: "Slack", Status: "connected", IntegrationMethod: "OAuth API", AssetsFound: 7, LastScan: older, Category: "productivity"},
		{ID: "conn-012", Name: "Teams", Provider: "Microsoft", Status: "pending", IntegrationMethod: "Graph API", AssetsFound: 0, LastScan: weekAgo, Category: "productivity"},
		{ID: "conn-013", Name: "Jira", Provider: "Atlassian", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 3, LastScan: older, Category: "devops"},
		{ID: "conn-014", Name: "Snowflake", Provider: "Snowflake", Status: "connected", IntegrationMethod: "SDK", AssetsFound: 5, LastScan: recent, Category: "data"},
		{ID: "conn-015", Name: "Databricks", Provider: "Databricks", Status: "pending", IntegrationMethod: "SDK", AssetsFound: 0, LastScan: weekAgo, Category: "data"},
		{ID: "conn-016", Name: "AWS", Provider: "Amazon", Status: "connected", IntegrationMethod: "Cloud SDK", AssetsFound: 25, LastScan: recent, Category: "cloud"},
		{ID: "conn-017", Name: "Azure", Provider: "Microsoft", Status: "connected", IntegrationMethod: "Cloud SDK", AssetsFound: 18, LastScan: recent, Category: "cloud"},
		{ID: "conn-018", Name: "GCP", Provider: "Google", Status: "connected", IntegrationMethod: "Cloud SDK", AssetsFound: 9, LastScan: recent, Category: "cloud"},
		{ID: "conn-019", Name: "Okta", Provider: "Okta", Status: "connected", IntegrationMethod: "OIDC + SCIM", AssetsFound: 32, LastScan: recent, Category: "identity"},
		{ID: "conn-020", Name: "HashiCorp Vault", Provider: "HashiCorp", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 14, LastScan: recent, Category: "secrets"},
		{ID: "conn-021", Name: "Pinecone", Provider: "Pinecone", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 6, LastScan: older, Category: "vector_db"},
		{ID: "conn-022", Name: "Milvus", Provider: "Zilliz", Status: "connected", IntegrationMethod: "gRPC", AssetsFound: 4, LastScan: recent, Category: "vector_db"},
		{ID: "conn-023", Name: "Weaviate", Provider: "Weaviate", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 3, LastScan: older, Category: "vector_db"},
		{ID: "conn-024", Name: "PostgreSQL", Provider: "PostgreSQL", Status: "connected", IntegrationMethod: "SQL", AssetsFound: 22, LastScan: recent, Category: "database"},
		{ID: "conn-025", Name: "Redis", Provider: "Redis", Status: "connected", IntegrationMethod: "SDK", AssetsFound: 11, LastScan: recent, Category: "database"},
		{ID: "conn-026", Name: "Elasticsearch", Provider: "Elastic", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 9, LastScan: recent, Category: "database"},
		{ID: "conn-027", Name: "OpenTelemetry", Provider: "CNCF", Status: "connected", IntegrationMethod: "OTLP", AssetsFound: 41, LastScan: recent, Category: "observability"},
		{ID: "conn-028", Name: "Prometheus", Provider: "Prometheus", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 27, LastScan: recent, Category: "observability"},
		{ID: "conn-029", Name: "Grafana", Provider: "Grafana", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 12, LastScan: older, Category: "observability"},
		{ID: "conn-030", Name: "Datadog", Provider: "Datadog", Status: "pending", IntegrationMethod: "REST API", AssetsFound: 0, LastScan: weekAgo, Category: "observability"},
		{ID: "conn-031", Name: "Splunk", Provider: "Splunk", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 16, LastScan: recent, Category: "security"},
		{ID: "conn-032", Name: "Microsoft Sentinel", Provider: "Microsoft", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 8, LastScan: recent, Category: "security"},
		{ID: "conn-033", Name: "CrowdStrike", Provider: "CrowdStrike", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 7, LastScan: recent, Category: "security"},
		{ID: "conn-034", Name: "Wiz", Provider: "Wiz", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 19, LastScan: recent, Category: "security"},
		{ID: "conn-035", Name: "GitHub", Provider: "GitHub", Status: "connected", IntegrationMethod: "REST API + Webhooks", AssetsFound: 45, LastScan: recent, Category: "devops"},
		{ID: "conn-036", Name: "GitLab", Provider: "GitLab", Status: "connected", IntegrationMethod: "REST API + Webhooks", AssetsFound: 28, LastScan: recent, Category: "devops"},
		{ID: "conn-037", Name: "Jenkins", Provider: "Jenkins", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 13, LastScan: older, Category: "devops"},
		{ID: "conn-038", Name: "Argo CD", Provider: "CNCF", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 10, LastScan: recent, Category: "devops"},
		{ID: "conn-039", Name: "Kubernetes", Provider: "CNCF", Status: "connected", IntegrationMethod: "K8s API", AssetsFound: 54, LastScan: recent, Category: "cloud"},
		{ID: "conn-040", Name: "Istio", Provider: "CNCF", Status: "connected", IntegrationMethod: "gRPC", AssetsFound: 17, LastScan: recent, Category: "cloud"},
		{ID: "conn-041", Name: "Apache Kafka", Provider: "Apache", Status: "connected", IntegrationMethod: "Kafka Protocol", AssetsFound: 23, LastScan: recent, Category: "data"},
		{ID: "conn-042", Name: "RabbitMQ", Provider: "RabbitMQ", Status: "connected", IntegrationMethod: "AMQP", AssetsFound: 6, LastScan: older, Category: "data"},
		{ID: "conn-043", Name: "Temporal", Provider: "Temporal", Status: "connected", IntegrationMethod: "gRPC", AssetsFound: 9, LastScan: recent, Category: "workflow"},
		{ID: "conn-044", Name: "Camunda", Provider: "Camunda", Status: "connected", IntegrationMethod: "REST API", AssetsFound: 5, LastScan: older, Category: "workflow"},
		{ID: "conn-045", Name: "Slack", Provider: "Slack", Status: "connected", IntegrationMethod: "OAuth API", AssetsFound: 7, LastScan: older, Category: "productivity"},
		{ID: "conn-046", Name: "LangChain", Provider: "LangChain", Status: "connected", IntegrationMethod: "SDK Instrumentation", AssetsFound: 21, LastScan: recent, Category: "ai_framework"},
		{ID: "conn-047", Name: "LangGraph", Provider: "LangChain", Status: "connected", IntegrationMethod: "SDK Instrumentation", AssetsFound: 14, LastScan: recent, Category: "ai_framework"},
		{ID: "conn-048", Name: "CrewAI", Provider: "CrewAI", Status: "connected", IntegrationMethod: "SDK Instrumentation", AssetsFound: 8, LastScan: recent, Category: "ai_framework"},
		{ID: "conn-049", Name: "LlamaIndex", Provider: "LlamaIndex", Status: "connected", IntegrationMethod: "SDK Instrumentation", AssetsFound: 11, LastScan: recent, Category: "ai_framework"},
		{ID: "conn-050", Name: "Ollama", Provider: "Ollama", Status: "connected", IntegrationMethod: "Native API", AssetsFound: 6, LastScan: recent, Category: "ai_provider"},
		{ID: "conn-051", Name: "vLLM", Provider: "vLLM", Status: "connected", IntegrationMethod: "OpenAI-compatible", AssetsFound: 4, LastScan: recent, Category: "ai_provider"},
		{ID: "conn-052", Name: "NIST AI RMF", Provider: "NIST", Status: "connected", IntegrationMethod: "Policy Pack", AssetsFound: 120, LastScan: recent, Category: "compliance"},
		{ID: "conn-053", Name: "ISO 42001", Provider: "ISO", Status: "connected", IntegrationMethod: "Policy Pack", AssetsFound: 96, LastScan: recent, Category: "compliance"},
		{ID: "conn-054", Name: "EU AI Act", Provider: "European Commission", Status: "connected", IntegrationMethod: "Policy Pack", AssetsFound: 88, LastScan: recent, Category: "compliance"},
	}

	discoveryAssets := []struct {
		Name     string
		Type     string
		Source   string
		Risk     float64
	}{
		{Name: "GPT-4o Deployment", Type: "LLM", Source: "OpenAI", Risk: 2.1},
		{Name: "GPT-4o-mini Internal", Type: "LLM", Source: "OpenAI", Risk: 1.8},
		{Name: "DALL-E 3 Image Gen", Type: "Model", Source: "OpenAI", Risk: 3.2},
		{Name: "Claude 3.5 Sonnet", Type: "LLM", Source: "Anthropic", Risk: 1.5},
		{Name: "Claude 3 Haiku", Type: "LLM", Source: "Anthropic", Risk: 1.2},
		{Name: "Gemini Pro Chat", Type: "Chatbot", Source: "Gemini", Risk: 2.8},
		{Name: "Azure GPT-4 Internal", Type: "LLM", Source: "Azure OpenAI", Risk: 2.5},
		{Name: "Azure AI Search Pipeline", Type: "RAG Pipeline", Source: "Azure OpenAI", Risk: 3.0},
		{Name: "Bedrock Claude Agent", Type: "Agent", Source: "AWS Bedrock", Risk: 2.3},
		{Name: "Bedrock Titan Embeddings", Type: "Model", Source: "AWS Bedrock", Risk: 1.9},
		{Name: "Vertex AI Gemini Pro", Type: "LLM", Source: "Google Vertex", Risk: 2.0},
		{Name: "Vertex Embeddings API", Type: "Model", Source: "Google Vertex", Risk: 1.7},
		{Name: "Einstein AI Copilot", Type: "Chatbot", Source: "Salesforce", Risk: 3.5},
		{Name: "ServiceNow AI Ops", Type: "Agent", Source: "ServiceNow", Risk: 3.1},
		{Name: "Copilot for M365", Type: "Chatbot", Source: "Microsoft 365", Risk: 2.7},
		{Name: "Slack GPT Bot", Type: "Chatbot", Source: "Slack", Risk: 4.2},
		{Name: "Jira Smart Assistant", Type: "Agent", Source: "Jira", Risk: 2.4},
		{Name: "Snowflake Cortex AI", Type: "LLM", Source: "Snowflake", Risk: 2.9},
		{Name: "AWS SageMaker Studio", Type: "Model", Source: "AWS", Risk: 1.6},
		{Name: "Azure ML Workspace", Type: "Model", Source: "Azure", Risk: 1.4},
	}

	rng := rand.New(rand.NewSource(time.Now().UnixNano()))
	s.DiscoveryResults = make([]DiscoveryResult, 0, len(discoveryAssets))
	for i, a := range discoveryAssets {
		discoveredAt := now.Add(-time.Duration(rng.Intn(72)) * time.Hour).Format(time.RFC3339)
		s.DiscoveryResults = append(s.DiscoveryResults, DiscoveryResult{
			ID:           fmt.Sprintf("disc-%03d", i+1),
			AssetName:    a.Name,
			AssetType:    a.Type,
			Source:       a.Source,
			RiskScore:    a.Risk,
			DiscoveredAt: discoveredAt,
		})
	}

	shadows := []struct {
		Name       string
		Type       string
		Department string
		Email      string
		Risk       float64
	}{
		{Name: "Unofficial ChatGPT Team", Type: "Chatbot", Department: "Marketing", Email: "user@acme.com", Risk: 8.5},
		{Name: "Shadow Claude Pro Account", Type: "LLM", Department: "Engineering", Email: "dev@acme.com", Risk: 7.2},
		{Name: "Rogue Gemini API Key", Type: "LLM", Department: "Product", Email: "pm@acme.com", Risk: 9.1},
		{Name: "Unapproved Copilot Plugin", Type: "Agent", Department: "Sales", Email: "sales@acme.com", Risk: 6.8},
		{Name: "Personal OpenAI Account", Type: "LLM", Department: "Finance", Email: "finance@acme.com", Risk: 7.9},
	}

	s.ShadowAI = make([]ShadowAIFinding, 0, len(shadows))
	for i, sa := range shadows {
		detectedAt := now.Add(-time.Duration(rng.Intn(14*24)) * time.Hour).Format(time.RFC3339)
		s.ShadowAI = append(s.ShadowAI, ShadowAIFinding{
			ID:         fmt.Sprintf("shadow-%03d", i+1),
			Name:       sa.Name,
			Type:       sa.Type,
			Department: sa.Department,
			UserEmail:  sa.Email,
			RiskScore:  sa.Risk,
			DetectedAt: detectedAt,
		})
	}
}