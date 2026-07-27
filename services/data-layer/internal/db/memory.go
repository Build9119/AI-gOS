package db

import (
	"fmt"
	"math/rand"
	"sync"
	"time"
)

// ---------------------------------------------------------------------------
// Data types (plain structs, no protobuf dependency)
// ---------------------------------------------------------------------------

type KnowledgeItem struct {
	ID                 string   `json:"id"`
	Title              string   `json:"title"`
	ContentType        string   `json:"content_type"`
	Content            string   `json:"content"`
	Source             string   `json:"source"`
	Department         string   `json:"department"`
	Tags               []string `json:"tags"`
	VectorEmbeddingID  string   `json:"vector_embedding_id"`
	CreatedAt          string   `json:"created_at"`
	UpdatedAt          string   `json:"updated_at"`
}

type Policy struct {
	ID           string   `json:"id"`
	Name         string   `json:"name"`
	Description  string   `json:"description"`
	Framework    string   `json:"framework"`
	Status       string   `json:"status"`
	Severity     string   `json:"severity"`
	RegoPolicy   string   `json:"rego_policy"`
	Scope        string   `json:"scope"`
	Triggers     []string `json:"triggers"`
	Actions      []string `json:"actions"`
	ApprovalPath []string `json:"approval_path"`
	Version      string   `json:"version"`
	CreatedAt    string   `json:"created_at"`
	UpdatedAt    string   `json:"updated_at"`
}

type TelemetryRecord struct {
	ID                string  `json:"id"`
	AssetID           string  `json:"asset_id"`
	ModelID           string  `json:"model_id"`
	PromptTokens      int64   `json:"prompt_tokens"`
	CompletionTokens  int64   `json:"completion_tokens"`
	TotalTokens       int64   `json:"total_tokens"`
	LatencyMs         float64 `json:"latency_ms"`
	Cost              float64 `json:"cost"`
	HallucinationScore float64 `json:"hallucination_score"`
	AccuracyScore     float64 `json:"accuracy_score"`
	UserID            string  `json:"user_id"`
	SessionID         string  `json:"session_id"`
	StatusCode        int     `json:"status_code"`
	CreatedAt         string  `json:"created_at"`
}

type Model struct {
	ID              string   `json:"id"`
	Name            string   `json:"name"`
	Provider        string   `json:"provider"`
	Version         string   `json:"version"`
	Type            string   `json:"type"`
	Status          string   `json:"status"`
	ContextWindow   int      `json:"context_window"`
	MaxTokens       int      `json:"max_tokens"`
	LatencyP50Ms    float64  `json:"latency_p50_ms"`
	CostPer1KTokens float64  `json:"cost_per_1k_tokens"`
	Capabilities    []string `json:"capabilities"`
	Metadata        string   `json:"metadata"`
	CreatedAt       string   `json:"created_at"`
}

type Agent struct {
	ID            string   `json:"id"`
	Name          string   `json:"name"`
	Description   string   `json:"description"`
	Type          string   `json:"type"`
	ModelID       string   `json:"model_id"`
	Status        string   `json:"status"`
	MemoryType    string   `json:"memory_type"`
	Tools         []string `json:"tools"`
	MaxIterations int      `json:"max_iterations"`
	CreatedAt     string   `json:"created_at"`
	UpdatedAt     string   `json:"updated_at"`
}

type Prompt struct {
	ID         string   `json:"id"`
	Name       string   `json:"name"`
	Content    string   `json:"content"`
	Version    string   `json:"version"`
	Category   string   `json:"category"`
	Status     string   `json:"status"`
	Variables  []string `json:"variables"`
	Guardrails []string `json:"guardrails"`
	UsageCount int64    `json:"usage_count"`
	CreatedBy  string   `json:"created_by"`
	CreatedAt  string   `json:"created_at"`
	UpdatedAt  string   `json:"updated_at"`
}

type VectorDB struct {
	ID              string `json:"id"`
	Name            string `json:"name"`
	Provider        string `json:"provider"`
	Endpoint        string `json:"endpoint"`
	Dimension       int    `json:"dimension"`
	Metric          string `json:"metric"`
	Status          string `json:"status"`
	CollectionCount int    `json:"collection_count"`
	TotalVectors    int64  `json:"total_vectors"`
	CreatedAt       string `json:"created_at"`
}

type KnowledgeGraphEdge struct {
	ID           string  `json:"id"`
	SourceID     string  `json:"source_id"`
	TargetID     string  `json:"target_id"`
	Relationship string  `json:"relationship"`
	Weight       float64 `json:"weight"`
	Metadata     string  `json:"metadata"`
	CreatedAt    string  `json:"created_at"`
}

// ---------------------------------------------------------------------------
// MemoryStore
// ---------------------------------------------------------------------------

type MemoryStore struct {
	mu            sync.RWMutex
	knowledge     map[string]*KnowledgeItem
	policies      map[string]*Policy
	telemetry     map[string]*TelemetryRecord
	models        map[string]*Model
	agents        map[string]*Agent
	prompts       map[string]*Prompt
	vectorDBs     map[string]*VectorDB
	knowledgeGraph map[string]*KnowledgeGraphEdge
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{
		knowledge:      make(map[string]*KnowledgeItem),
		policies:       make(map[string]*Policy),
		telemetry:      make(map[string]*TelemetryRecord),
		models:         make(map[string]*Model),
		agents:         make(map[string]*Agent),
		prompts:        make(map[string]*Prompt),
		vectorDBs:      make(map[string]*VectorDB),
		knowledgeGraph: make(map[string]*KnowledgeGraphEdge),
	}
}

// ---------------------------------------------------------------------------
// Seed
// ---------------------------------------------------------------------------

func (s *MemoryStore) Seed() {
	s.seedKnowledge()
	s.seedPolicies()
	s.seedTelemetry()
	s.seedModels()
	s.seedAgents()
	s.seedPrompts()
	s.seedVectorDBs()
	s.seedKnowledgeGraph()
}

func ts(offsetDays int) string {
	return time.Now().Add(-time.Duration(offsetDays) * 24 * time.Hour).Format(time.RFC3339)
}

func uuid(i int, prefix string) string {
	return fmt.Sprintf("%s-%08x-0000-0000-0000-000000000000", prefix, i)
}

// ---- Knowledge Base (20 items) --------------------------------------------

func (s *MemoryStore) seedKnowledge() {
	titles := []string{
		"Getting Started with AI-GOS",
		"Model Deployment Best Practices",
		"Prompt Engineering Guide",
		"Security Compliance Handbook",
		"LLM Fine-Tuning Workflow",
		"Data Privacy Guidelines",
		"Incident Response Runbook",
		"Model Evaluation Framework",
		"Cost Optimization Strategies",
		"Governance Policy Overview",
		"Vector Database Setup Guide",
		"Agent Orchestration Patterns",
		"Monitoring & Observability",
		"API Integration Standards",
		"Hallucination Mitigation Techniques",
		"Multi-Model Routing Strategy",
		"Audit Trail Requirements",
		"Knowledge Base Curation",
		"Retrieval-Augmented Generation (RAG)",
		"Model Versioning & Lifecycle",
	}
	contentTypes := []string{"guide", "reference", "tutorial", "handbook", "policy", "runbook", "framework", "strategy"}
	sources := []string{"internal", "vendor", "community", "research", "regulatory"}
	departments := []string{"Engineering", "Data Science", "Security", "Compliance", "Product", "Operations", "Research"}
	tagPool := []string{"ai", "llm", "mlops", "security", "compliance", "governance", "optimization", "deployment", "monitoring", "rag", "agents", "prompts", "vectors", "cost", "privacy"}

	for i, title := range titles {
		n := i + 1
		contentType := contentTypes[i%len(contentTypes)]
		source := sources[i%len(sources)]
		dept := departments[i%len(departments)]
		tags := []string{tagPool[i%len(tagPool)], tagPool[(i+3)%len(tagPool)], tagPool[(i+7)%len(tagPool)]}

		s.knowledge[uuid(n, "kb")] = &KnowledgeItem{
			ID:                uuid(n, "kb"),
			Title:             title,
			ContentType:       contentType,
			Content:           fmt.Sprintf("Enterprise knowledge content for %s.", title),
			Source:            source,
			Department:        dept,
			Tags:              tags,
			VectorEmbeddingID: fmt.Sprintf("emb-kb-%d", n),
			CreatedAt:         ts(200 - n),
			UpdatedAt:         ts(n),
		}
	}
}

// ---- Policies (12 items) ---------------------------------------------------

func (s *MemoryStore) seedPolicies() {
	type pd struct {
		name, desc, framework, status, severity, rego, scope, version string
		triggers, actions, approval                                   []string
	}
	policyData := []pd{
		{"Data Retention Policy", "Governs data retention periods", "SOC2", "active", "high",
			`package compliance\ndeny { data.retention.days > 365 }`, "all-data", "2.1.0",
			[]string{"data_ingest", "data_update"}, []string{"archive", "notify_compliance"}, []string{"compliance-officer", "ciso"}},
		{"Model Approval Gate", "Requires approval for model deployment", "ISO-42001", "active", "critical",
			`package governance\ndeny { not data.model.approved }`, "model_register", "1.0.0",
			[]string{"block_deploy", "escalate"}, []string{"ml-eng-lead", "ai-governance-board"}, []string{"ml-eng-lead", "ai-governance-board"}},
		{"PII Detection Rule", "Detects PII in prompts and responses", "GDPR", "active", "critical",
			`package privacy\ndeny { contains(input.prompt, "@") }`, "prompt_submit", "3.0.0",
			[]string{"redact", "log_alert"}, []string{"dpo"}, []string{"dpo"}},
		{"Rate Limit Policy", "Limits API requests per tenant", "SLA", "active", "medium",
			`package ops\nallow { input.rate < 1000 }`, "api_request", "1.2.0",
			[]string{"throttle", "warn"}, []string{"ops-lead"}, []string{"ops-lead"}},
		{"Bias Detection", "Detects biased outputs from models", "NIST-AI", "active", "high",
			`package fairness\ndeny { data.bias.score > 0.8 }`, "model_inference", "1.0.0",
			[]string{"block_output", "flag_review"}, []string{"ethics-board"}, []string{"ethics-board"}},
		{"Cost Control Policy", "Enforces budget limits per department", "FinOps", "active", "medium",
			`package cost\nallow { data.spend.monthly < 50000 }`, "billing_update", "2.0.0",
			[]string{"cap_spend", "alert_finance"}, []string{"finance-lead", "cfo"}, []string{"finance-lead", "cfo"}},
		{"Access Control Policy", "RBAC for AI asset access", "SOC2", "active", "high",
			`package auth\nallow { data.user.role in ["admin","engineer"] }`, "user_login", "1.5.0",
			[]string{"grant_access", "audit_log"}, []string{"security-lead"}, []string{"security-lead"}},
		{"Audit Trail Policy", "Mandatory logging of all AI actions", "ISO-42001", "active", "medium",
			`package audit\nallow { data.audit.enabled }`, "action_execute", "1.0.0",
			[]string{"log_event", "retain_7y"}, []string{"compliance-officer"}, []string{"compliance-officer"}},
		{"Vendor Risk Policy", "Assesses third-party model risk", "NIST-AI", "active", "high",
			`package vendor\ndeny { data.vendor.risk > 7 }`, "vendor_onboard", "1.1.0",
			[]string{"require_assessment", "restrict_use"}, []string{"procurement", "ciso"}, []string{"procurement", "ciso"}},
		{"Data Residency Policy", "Data must stay in approved regions", "GDPR", "active", "critical",
			`package residency\nallow { data.region in ["us","eu"] }`, "data_migration", "1.0.0",
			[]string{"block_migration", "notify_compliance"}, []string{"dpo", "legal"}, []string{"dpo", "legal"}},
		{"Model Retire Policy", "Automatic model sunset lifecycle", "ISO-42001", "active", "low",
			`package lifecycle\nallow { data.model.age_days < 365 }`, "model_inactive", "1.0.0",
			[]string{"notify_owner", "schedule_retire"}, []string{"ml-eng-lead"}, []string{"ml-eng-lead"}},
		{"Safety Guardrails Policy", "Content filtering for harmful outputs", "NIST-AI", "active", "critical",
			`package safety\ndeny { data.content.harmful }`, "output_generate", "2.3.0",
			[]string{"block_output", "alert_moderator"}, []string{"ethics-board", "ciso"}, []string{"ethics-board", "ciso"}},
	}

	for i, p := range policyData {
		n := i + 1
		s.policies[uuid(n, "pol")] = &Policy{
			ID:           uuid(n, "pol"),
			Name:         p.name,
			Description:  p.desc,
			Framework:    p.framework,
			Status:       p.status,
			Severity:     p.severity,
			RegoPolicy:   p.rego,
			Scope:        p.scope,
			Triggers:     p.triggers,
			Actions:      p.actions,
			ApprovalPath: p.approval,
			Version:      p.version,
			CreatedAt:    ts(180 - i*15),
			UpdatedAt:    ts(i * 5),
		}
	}
}

// ---- Telemetry (15 records) ------------------------------------------------

func (s *MemoryStore) seedTelemetry() {
	assetIDs := []string{uuid(1, "ast"), uuid(2, "ast"), uuid(3, "ast"), uuid(4, "ast"), uuid(5, "ast")}
	modelIDs := []string{uuid(1, "mdl"), uuid(2, "mdl"), uuid(3, "mdl")}
	users := []string{"alice", "bob", "carol", "david", "eva"}
	statusCodes := []int{200, 200, 200, 200, 400, 200, 200, 500, 200, 200, 200, 403, 200, 200, 200}

	for i := 0; i < 15; i++ {
		n := i + 1
		prompt := int64(rand.Intn(2000) + 50)
		completion := int64(rand.Intn(4000) + 50)
		total := prompt + completion

		s.telemetry[uuid(n, "tel")] = &TelemetryRecord{
			ID:                uuid(n, "tel"),
			AssetID:           assetIDs[i%len(assetIDs)],
			ModelID:           modelIDs[i%len(modelIDs)],
			PromptTokens:      prompt,
			CompletionTokens:  completion,
			TotalTokens:       total,
			LatencyMs:         float64(rand.Intn(5000) + 50),
			Cost:              float64(total) * 0.000003,
			HallucinationScore: float64(rand.Intn(30)) / 100.0,
			AccuracyScore:     float64(rand.Intn(30)+70) / 100.0,
			UserID:            users[i%len(users)],
			SessionID:         fmt.Sprintf("sess-%08x", i+1),
			StatusCode:        statusCodes[i],
			CreatedAt:         ts(i * 2),
		}
	}
}

// ---- Models (12 items) -----------------------------------------------------

func (s *MemoryStore) seedModels() {
	modelData := []struct {
		name, provider, version, mtype, status string
		ctxWin, maxTok                         int
		latP50, cost                           float64
		caps                                   []string
	}{
		{"GPT-4o", "OpenAI", "2024-06-01", "llm", "active", 128000, 4096, 850, 0.005,
			[]string{"chat", "function_calling", "vision", "json_mode"}},
		{"GPT-4o-mini", "OpenAI", "2024-06-01", "llm", "active", 128000, 4096, 320, 0.0005,
			[]string{"chat", "function_calling", "json_mode"}},
		{"Claude-3.5-Sonnet", "Anthropic", "2024-10-01", "llm", "active", 200000, 8192, 1100, 0.003,
			[]string{"chat", "function_calling", "vision", "coding"}},
		{"Claude-3-Haiku", "Anthropic", "2024-06-01", "llm", "active", 200000, 4096, 280, 0.00025,
			[]string{"chat", "function_calling", "fast"}},
		{"Gemini-1.5-Pro", "Google", "2024-05-01", "llm", "active", 1048576, 8192, 950, 0.0035,
			[]string{"chat", "function_calling", "vision", "audio", "code"}},
		{"Gemini-1.5-Flash", "Google", "2024-05-01", "llm", "active", 1048576, 8192, 300, 0.0005,
			[]string{"chat", "function_calling", "vision", "fast"}},
		{"Llama-3.1-70B", "Meta", "3.1", "llm", "active", 128000, 4096, 1400, 0.001,
			[]string{"chat", "function_calling"}},
		{"Mistral-Large-2", "Mistral", "2.0", "llm", "active", 128000, 8192, 780, 0.002,
			[]string{"chat", "function_calling", "coding"}},
		{"text-embedding-3-large", "OpenAI", "3", "embedding", "active", 8191, 0, 150, 0.00013,
			[]string{"embedding", "semantic_search"}},
		{"voyage-2", "Voyage AI", "2", "embedding", "active", 16000, 0, 120, 0.0001,
			[]string{"embedding", "semantic_search"}},
		{"Whisper-1", "OpenAI", "1", "speech", "active", 0, 0, 2100, 0.006,
			[]string{"transcription", "translation"}},
		{"DALL-E-3", "OpenAI", "3", "image", "active", 0, 0, 5200, 0.040,
			[]string{"image_generation"}},
	}

	for i, m := range modelData {
		n := i + 1
		s.models[uuid(n, "mdl")] = &Model{
			ID:              uuid(n, "mdl"),
			Name:            m.name,
			Provider:        m.provider,
			Version:         m.version,
			Type:            m.mtype,
			Status:          m.status,
			ContextWindow:   m.ctxWin,
			MaxTokens:       m.maxTok,
			LatencyP50Ms:    m.latP50,
			CostPer1KTokens: m.cost,
			Capabilities:    m.caps,
			Metadata:        `{"source": "official"}`,
			CreatedAt:       ts(90 - i*7),
		}
	}
}

// ---- Agents (8 items) ------------------------------------------------------

func (s *MemoryStore) seedAgents() {
	agentData := []struct {
		name, desc, atype, mid, status, mem string
		tools                                []string
		maxIt                                 int
	}{
		{"SupportBot", "Customer support automation agent", "chatbot", uuid(1, "mdl"), "active", "vector",
			[]string{"retriever", "web_search", "ticket_create"}, 20},
		{"CodeReviewer", "Automated code review agent", "coding", uuid(2, "mdl"), "active", "buffer",
			[]string{"file_read", "git_diff", "lint_check"}, 15},
		{"DataAnalyst", "Data analysis and visualization agent", "analytics", uuid(5, "mdl"), "active", "hybrid",
			[]string{"sql_execute", "chart_gen", "csv_parse"}, 25},
		{"SecurityMonitor", "Security event monitoring agent", "security", uuid(3, "mdl"), "active", "vector",
			[]string{"log_watch", "alert_eval", "incident_create"}, 10},
		{"DocGenerator", "Documentation generation agent", "writing", uuid(3, "mdl"), "paused", "buffer",
			[]string{"file_write", "template_fill", "markdown_render"}, 30},
		{"ComplianceChecker", "Compliance validation agent", "audit", uuid(1, "mdl"), "active", "vector",
			[]string{"policy_check", "report_gen", "evidence_gather"}, 15},
		{"OnboardingAgent", "Employee onboarding assistant", "chatbot", uuid(4, "mdl"), "active", "hybrid",
			[]string{"email_send", "doc_search", "form_fill", "calendar"}, 20},
		{"ModelTuner", "Automated model fine-tuning agent", "mlops", uuid(7, "mdl"), "review", "buffer",
			[]string{"hpo_run", "eval_run", "model_push", "data_split"}, 30},
	}

	for i, a := range agentData {
		n := i + 1
		s.agents[uuid(n, "agt")] = &Agent{
			ID:            uuid(n, "agt"),
			Name:          a.name,
			Description:   a.desc,
			Type:          a.atype,
			ModelID:       a.mid,
			Status:        a.status,
			MemoryType:    a.mem,
			Tools:         a.tools,
			MaxIterations: a.maxIt,
			CreatedAt:     ts(150 - i*18),
			UpdatedAt:     ts(i * 7),
		}
	}
}

// ---- Prompts (15 items) ----------------------------------------------------

func (s *MemoryStore) seedPrompts() {
	promptData := []struct {
		name, content, version, category, status string
		vars, guardrails                        []string
		usage          int64
			createdBy      string
	}{
		{"System Greeting", "You are a helpful AI assistant.", "1.0", "system", "active", nil, nil, 15000, "alice"},
		{"Summarizer", "Summarize the following text in {{lang}}:\n\n{{text}}", "2.1", "summarization", "active",
			[]string{"lang", "text"}, []string{"max_length:500"}, 8900, "bob"},
		{"Code Generator", "Write {{language}} code that {{spec}}", "1.0", "code", "active",
			[]string{"language", "spec"}, []string{"no_exec"}, 23000, "carol"},
		{"Customer Reply", "Reply to customer: {{message}}. Tone: {{tone}}", "3.0", "customer-support", "active",
			[]string{"message", "tone"}, []string{"pii_scan", "sentiment_check"}, 42000, "alice"},
		{"Translation", "Translate the following to {{target_lang}}:\n\n{{text}}", "1.2", "translation", "active",
			[]string{"target_lang", "text"}, nil, 18000, "eva"},
		{"Classification", "Classify the text into {{categories}}", "1.0", "classification", "active",
			[]string{"categories", "text"}, []string{"bias_check"}, 12000, "bob"},
		{"Extraction", "Extract {{fields}} from the following text", "2.0", "extraction", "active",
			[]string{"fields", "text"}, nil, 9500, "david"},
		{"RAG Query", "Answer based on context:\nContext: {{context}}\nQuestion: {{question}}", "1.5", "rag", "active",
			[]string{"context", "question"}, []string{"hallucination_check", "citation_required"}, 31000, "alice"},
		{"Chain-of-Thought", "Think step by step:\n{{problem}}", "1.0", "reasoning", "active",
			[]string{"problem"}, nil, 7600, "carol"},
		{"Safety Check", "Analyze the following for harmful content:\n{{content}}", "2.0", "moderation", "draft",
			[]string{"content"}, []string{"no_output"}, 500, "security-lead"},
		{"SQL Generator", "Generate SQL for: {{query}}", "1.0", "code", "active",
			[]string{"query"}, []string{"sql_injection_check", "schema_constraint"}, 14500, "eva"},
		{"Email Draft", "Draft an email about {{topic}} to {{recipient}}", "1.1", "writing", "active",
			[]string{"topic", "recipient"}, []string{"pii_scan"}, 6700, "bob"},
		{"Sentiment Analysis", "Analyze sentiment of: {{text}}", "1.0", "classification", "active",
			[]string{"text"}, nil, 22000, "david"},
		{"JSON Formatter", "Convert the following to valid JSON:\n{{input}}", "1.0", "formatting", "active",
			[]string{"input"}, []string{"json_validate"}, 8300, "carol"},
		{"Incident Report", "Generate incident report summary:\n{{incident_details}}", "2.0", "operations", "active",
			[]string{"incident_details"}, []string{"severity_required"}, 4100, "ops-lead"},
	}

	for i, p := range promptData {
		n := i + 1
		usage := p.usage
		if usage == 0 {
			usage = int64(rand.Intn(5000) + 100)
		}
		cbStr := p.createdBy
		if cbStr == "" {
			cbStr = "system"
		} else {
			cbStr = "user-" + p.createdBy
		}

		s.prompts[uuid(n, "prm")] = &Prompt{
			ID:         uuid(n, "prm"),
			Name:       p.name,
			Content:    p.content,
			Version:    p.version,
			Category:   p.category,
			Status:     p.status,
			Variables:  p.vars,
			Guardrails: p.guardrails,
			UsageCount: usage,
			CreatedBy:  cbStr,
			CreatedAt:  ts(120 - i*8),
			UpdatedAt:  ts(i * 3),
		}
	}
}

// ---- Vector Databases (5 items) --------------------------------------------

func (s *MemoryStore) seedVectorDBs() {
	vdbData := []struct {
		name, provider, endpoint, metric, status string
		dim, collections                         int
		vectors                                  int64
	}{
		{"Pinecone-Prod", "Pinecone", "https://prod-xyz.pinecone.io", "cosine", "active", 1536, 12, 2500000},
		{"Weaviate-Dev", "Weaviate", "https://weaviate.dev.ai-gos.local", "dot", "active", 1024, 5, 450000},
		{"Qdrant-Staging", "Qdrant", "https://qdrant.staging.ai-gos.local", "cosine", "active", 768, 3, 180000},
		{"Milvus-Data", "Milvus", "https://milvus.data.ai-gos.local", "l2", "active", 1536, 8, 1200000},
		{"Chroma-Experimental", "Chroma", "http://chroma.local:8000", "cosine", "inactive", 384, 2, 55000},
	}

	for i, v := range vdbData {
		n := i + 1
		s.vectorDBs[uuid(n, "vdb")] = &VectorDB{
			ID:              uuid(n, "vdb"),
			Name:            v.name,
			Provider:        v.provider,
			Endpoint:        v.endpoint,
			Dimension:       v.dim,
			Metric:          v.metric,
			Status:          v.status,
			CollectionCount: v.collections,
			TotalVectors:    v.vectors,
			CreatedAt:       ts(60 - i*10),
		}
	}
}

// ---- Knowledge Graph (12 edges) --------------------------------------------

func (s *MemoryStore) seedKnowledgeGraph() {
	edges := []struct {
		src, tgt, rel string
		weight        float64
		meta          string
	}{
		{uuid(1, "kb"), uuid(2, "kb"), "related_to", 0.85, `{"type": "semantic"}`},
		{uuid(1, "kb"), uuid(3, "kb"), "prerequisite", 0.72, `{"type": "hierarchical"}`},
		{uuid(2, "kb"), uuid(4, "kb"), "references", 0.63, `{"type": "reference"}`},
		{uuid(3, "kb"), uuid(5, "kb"), "extends", 0.91, `{"type": "semantic"}`},
		{uuid(4, "kb"), uuid(8, "kb"), "related_to", 0.54, `{"type": "semantic"}`},
		{uuid(5, "kb"), uuid(10, "kb"), "governs", 0.78, `{"type": "hierarchical"}`},
		{uuid(6, "kb"), uuid(9, "kb"), "optimizes", 0.67, `{"type": "functional"}`},
		{uuid(7, "kb"), uuid(4, "kb"), "complements", 0.82, `{"type": "functional"}`},
		{uuid(11, "kb"), uuid(13, "kb"), "depends_on", 0.95, `{"type": "dependency"}`},
		{uuid(12, "kb"), uuid(14, "kb"), "related_to", 0.60, `{"type": "semantic"}`},
		{uuid(15, "kb"), uuid(16, "kb"), "improves", 0.88, `{"type": "functional"}`},
		{uuid(17, "kb"), uuid(14, "kb"), "requires", 0.73, `{"type": "dependency"}`},
	}

	for i, e := range edges {
		n := i + 1
		s.knowledgeGraph[uuid(n, "kg")] = &KnowledgeGraphEdge{
			ID:           uuid(n, "kg"),
			SourceID:     e.src,
			TargetID:     e.tgt,
			Relationship: e.rel,
			Weight:       e.weight,
			Metadata:     e.meta,
			CreatedAt:    ts(i * 5),
		}
	}
}

// ---------------------------------------------------------------------------
// Accessors
// ---------------------------------------------------------------------------

func (s *MemoryStore) ListKnowledge() ([]*KnowledgeItem, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*KnowledgeItem, 0, len(s.knowledge))
	for _, v := range s.knowledge {
		result = append(result, v)
	}
	return result, len(result)
}

func (s *MemoryStore) ListPolicies() ([]*Policy, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*Policy, 0, len(s.policies))
	for _, v := range s.policies {
		result = append(result, v)
	}
	return result, len(result)
}

func (s *MemoryStore) ListTelemetry(assetID, from, to string) ([]*TelemetryRecord, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*TelemetryRecord, 0, len(s.telemetry))
	for _, v := range s.telemetry {
		if assetID != "" && v.AssetID != assetID {
			continue
		}
		result = append(result, v)
	}
	return result, len(result)
}

func (s *MemoryStore) ListModels() ([]*Model, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*Model, 0, len(s.models))
	for _, v := range s.models {
		result = append(result, v)
	}
	return result, len(result)
}

func (s *MemoryStore) ListAgents() ([]*Agent, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*Agent, 0, len(s.agents))
	for _, v := range s.agents {
		result = append(result, v)
	}
	return result, len(result)
}

func (s *MemoryStore) ListPrompts() ([]*Prompt, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*Prompt, 0, len(s.prompts))
	for _, v := range s.prompts {
		result = append(result, v)
	}
	return result, len(result)
}

func (s *MemoryStore) ListVectorDBs() ([]*VectorDB, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*VectorDB, 0, len(s.vectorDBs))
	for _, v := range s.vectorDBs {
		result = append(result, v)
	}
	return result, len(result)
}