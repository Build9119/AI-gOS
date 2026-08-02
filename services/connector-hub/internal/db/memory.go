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

// Integration is a first-class enterprise integration with OAuth config support.
type Integration struct {
	ID             string                 `json:"id"`
	Name           string                 `json:"name"`
	Provider       string                 `json:"provider"`
	Status         string                 `json:"status"` // connected, disconnected, error
	Category       string                 `json:"category"`
	Description    string                 `json:"description"`
	Scope          []string               `json:"scope,omitempty"`
	Config         map[string]interface{} `json:"config,omitempty"`
	AssetsFound    int32                  `json:"assets_found"`
	LastSync       string                 `json:"last_sync,omitempty"`
	ConfigComplete bool                   `json:"config_complete"`
	Health         string                 `json:"health"` // healthy, degraded, unknown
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
	Integrations     []Integration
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

	s.Integrations = []Integration{
		{
			ID: "int-m365", Name: "Microsoft 365", Provider: "microsoft", Category: "productivity",
			Status: "connected", ConfigComplete: true, Health: "healthy", AssetsFound: 24,
			Description: "Discover Copilot, M365 Copilot agents, and AI features across Exchange, Teams, and SharePoint.",
			Scope:       []string{"Files.Read.All", "Group.Read.All", "User.Read.All", "Sites.Read.All", "ChannelMember.Read.All"},
			Config:      map[string]interface{}{"tenant_id": "configured", "client_id": "configured", "client_secret": "configured"},
			LastSync:    recent,
		},
		{
			ID: "int-gws", Name: "Google Workspace", Provider: "google", Category: "productivity",
			Status: "connected", ConfigComplete: true, Health: "healthy", AssetsFound: 18,
			Description: "Discover Gemini for Workspace, Apps Script AI, and Vertex AI usage across Gmail, Drive, and Docs.",
			Scope:       []string{"https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/gmail.readonly"},
			Config:      map[string]interface{}{"client_email": "configured", "private_key_id": "configured", "delegated_user": "configured"},
			LastSync:    older,
		},
		{
			ID: "int-azure", Name: "Azure", Provider: "microsoft", Category: "cloud",
			Status: "connected", ConfigComplete: true, Health: "healthy", AssetsFound: 31,
			Description: "Discover Azure OpenAI, Azure ML, and AI services across subscriptions and resource groups.",
			Scope:       []string{"https://management.azure.com/.default"},
			Config:      map[string]interface{}{"subscription_id": "configured", "tenant_id": "configured", "client_id": "configured"},
			LastSync:    recent,
		},
		{
			ID: "int-aws", Name: "AWS", Provider: "amazon", Category: "cloud",
			Status: "connected", ConfigComplete: true, Health: "healthy", AssetsFound: 28,
			Description: "Discover Bedrock, SageMaker, and AI/ML resources across AWS accounts and regions.",
			Scope:       []string{"bedrock:ListModels", "sagemaker:ListNotebookInstances", "lambda:ListFunctions"},
			Config:      map[string]interface{}{"role_arn": "configured", "external_id": "configured", "regions": "configured"},
			LastSync:    recent,
		},
		{
			ID: "int-slack", Name: "Slack", Provider: "slack", Category: "productivity",
			Status: "connected", ConfigComplete: true, Health: "healthy", AssetsFound: 12,
			Description: "Discover Slack AI, Workflow Builder automations, and app integrations across workspaces.",
			Scope:       []string{"channels:read", "users:read", "team:read", "files:read"},
			Config:      map[string]interface{}{"bot_token": "configured", "workspace_id": "configured"},
			LastSync:    older,
		},
		{
			ID: "int-gh", Name: "GitHub", Provider: "github", Category: "devops",
			Status: "connected", ConfigComplete: true, Health: "healthy", AssetsFound: 21,
			Description: "Discover Copilot usage, AI code agents, and prompt libraries across organizations and repos.",
			Scope:       []string{"repo", "read:org", "copilot:read"},
			Config:      map[string]interface{}{"personal_access_token": "configured", "organizations": "configured"},
			LastSync:    recent,
		},
		{
			ID: "int-okta", Name: "Okta", Provider: "okta", Category: "identity",
			Status: "connected", ConfigComplete: true, Health: "healthy", AssetsFound: 9,
			Description: "Discover AI apps, OAuth clients, and identity-based AI access across the Okta org.",
			Scope:       []string{"okta.apps.read", "okta.users.read", "okta.groups.read"},
			Config:      map[string]interface{}{"api_token": "configured", "okta_domain": "configured"},
			LastSync:    older,
		},
	}
}

// ListIntegrations returns all enterprise integrations.
func (s *MemoryStore) ListIntegrations() []Integration {
	return s.Integrations
}

// GetIntegration returns a single integration by ID.
func (s *MemoryStore) GetIntegration(id string) (*Integration, error) {
	for i := range s.Integrations {
		if s.Integrations[i].ID == id {
			return &s.Integrations[i], nil
		}
	}
	return nil, fmt.Errorf("integration %q not found", id)
}

// SaveIntegrationConfig persists partial configuration and marks config complete.
func (s *MemoryStore) SaveIntegrationConfig(id string, cfg map[string]interface{}) (*Integration, error) {
	integ, err := s.GetIntegration(id)
	if err != nil {
		return nil, err
	}
	if integ.Config == nil {
		integ.Config = map[string]interface{}{}
	}
	for k, v := range cfg {
		integ.Config[k] = v
	}
	complete := true
	for _, v := range integ.Config {
		if s, ok := v.(string); ok && (s == "" || s == "configured" || s == "REPLACE_ME") {
			complete = false
		}
	}
	if len(integ.Config) == 0 {
		complete = false
	}
	integ.ConfigComplete = complete
	return integ, nil
}

// ConnectIntegration marks an integration as connected and performs a sync.
func (s *MemoryStore) ConnectIntegration(id string) (*Integration, error) {
	integ, err := s.GetIntegration(id)
	if err != nil {
		return nil, err
	}
	integ.Status = "connected"
	integ.Health = "healthy"
	integ.LastSync = time.Now().UTC().Format(time.RFC3339)
	if integ.AssetsFound == 0 {
		integ.AssetsFound = int32(5 + time.Now().UnixNano()%15)
	}
	return integ, nil
}

// DisconnectIntegration marks an integration as disconnected.
func (s *MemoryStore) DisconnectIntegration(id string) (*Integration, error) {
	integ, err := s.GetIntegration(id)
	if err != nil {
		return nil, err
	}
	integ.Status = "disconnected"
	integ.Health = "unknown"
	return integ, nil
}

// SyncIntegration runs a simulated sync and bumps asset counts.
func (s *MemoryStore) SyncIntegration(id string) (*Integration, error) {
	integ, err := s.GetIntegration(id)
	if err != nil {
		return nil, err
	}
	integ.LastSync = time.Now().UTC().Format(time.RFC3339)
	newAssets := int32((time.Now().UnixNano() % 4) + 1)
	integ.AssetsFound += newAssets
	integ.Health = "healthy"
	return integ, nil
}