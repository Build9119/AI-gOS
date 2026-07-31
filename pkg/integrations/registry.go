// Package integrations defines the vendor-neutral integration registry for
// AI-GOS. Every third-party ecosystem component is modeled as a pluggable
// Integration with a defined category, protocol, and capability contract.
// This keeps AI-GOS vendor-neutral: integrations are adapters, never
// hard dependencies.
package integrations

// Category enumerates the enterprise ecosystem categories AI-GOS integrates with.
type Category string

const (
	CategoryModelProvider   Category = "model_provider"
	CategoryCloud           Category = "cloud"
	CategoryIdentity        Category = "identity"
	CategoryAIFramework     Category = "ai_framework"
	CategoryVectorDB        Category = "vector_db"
	CategoryDatabase        Category = "database"
	CategoryObservability   Category = "observability"
	CategorySecurity        Category = "security"
	CategorySecrets         Category = "secrets"
	CategoryCICD            Category = "cicd"
	CategoryContainer       Category = "container"
	CategoryMessaging       Category = "messaging"
	CategoryWorkflowEngine  Category = "workflow_engine"
	CategoryTicketing       Category = "ticketing"
	CategoryCollaboration   Category = "collaboration"
	CategorySourceCode      Category = "source_code"
	CategoryEnterpriseBiz   Category = "enterprise_biz"
	CategoryCompliance      Category = "compliance"
)

// Capability describes a specific integration capability.
type Capability string

const (
	CapInference        Capability = "inference"
	CapEmbeddings       Capability = "embeddings"
	CapFunctionCalling  Capability = "function_calling"
	CapDiscovery        Capability = "discovery"
	CapSSO              Capability = "sso"
	CapSCIM             Capability = "scim"
	CapPolicies         Capability = "policy_engine"
	CapVectorSearch     Capability = "vector_search"
	CapSecrets          Capability = "secrets_management"
	CapMetrics          Capability = "metrics"
	CapTracing          Capability = "tracing"
	CapLogs             Capability = "logs"
	CapAlerting         Capability = "alerting"
	CapThreatIntel      Capability = "threat_intelligence"
	CapSIEM             Capability = "siem"
	CapWorkflow         Capability = "workflow"
	CapOrchestration    Capability = "orchestration"
	CapMessaging        Capability = "messaging"
	CapTicketing        Capability = "ticketing"
	CapCollaboration    Capability = "collaboration"
	CapSourceCode       Capability = "source_code"
	CapDataWarehouse    Capability = "data_warehouse"
	CapCompliance       Capability = "compliance"
	CapCICD             Capability = "cicd"
	CapRuntime          Capability = "container_runtime"
	CapServiceMesh      Capability = "service_mesh"
	CapAgentFramework   Capability = "agent_framework"
)

// Protocol enumerates supported integration protocols.
type Protocol string

const (
	ProtoREST         Protocol = "REST"
	ProtoRESTAuthOAuth Protocol = "REST+OAuth2"
	ProtoGRPC         Protocol = "gRPC"
	ProtoSDK          Protocol = "SDK"
	ProtoOIDC         Protocol = "OpenID Connect"
	ProtoSAML         Protocol = "SAML 2.0"
	ProtoSCIM         Protocol = "SCIM"
	ProtoApacheKafka  Protocol = "Kafka"
	ProtoAMQP         Protocol = "AMQP"
	ProtoNATS         Protocol = "NATS"
	ProtoGraphQL      Protocol = "GraphQL"
	ProtoSQL          Protocol = "SQL"
	ProtoOTel         Protocol = "OpenTelemetry"
	ProtoWebhook      Protocol = "Webhook"
	ProtoOllama       Protocol = "Ollama Native"
	ProtovLLM         Protocol = "OpenAI-compatible"
	ProtoCLI          Protocol = "CLI"
)

// Integration describes a single third-party integration point.
type Integration struct {
	ID          string       `json:"id"`
	Name        string       `json:"name"`
	Provider    string       `json:"provider"`
	Category    Category     `json:"category"`
	Protocols   []Protocol   `json:"protocols"`
	Capabilities []Capability `json:"capabilities"`
	Status      string       `json:"status"` // "available" | "certified" | "beta" | "planned"
	Description string       `json:"description"`
	SelfHosted  bool         `json:"self_hosted"` // deployable within enterprise perimeter
}

// Registry is the collection of all supported integrations.
type Registry struct {
	integrations []Integration
}

// NewRegistry returns a registry pre-populated with the full integration catalog.
func NewRegistry() *Registry {
	return &Registry{integrations: allIntegrations()}
}

// All returns the complete integration list.
func (r *Registry) All() []Integration { return r.integrations }

// ByCategory filters integrations by category.
func (r *Registry) ByCategory(c Category) []Integration {
	var out []Integration
	for _, i := range r.integrations {
		if i.Category == c {
			out = append(out, i)
		}
	}
	return out
}

// ByCapability filters integrations exposing a given capability.
func (r *Registry) ByCapability(c Capability) []Integration {
	var out []Integration
	for _, i := range r.integrations {
		for _, ic := range i.Capabilities {
			if ic == c {
				out = append(out, i)
				break
			}
		}
	}
	return out
}

// Certified returns only certified (production-ready) integrations.
func (r *Registry) Certified() []Integration {
	var out []Integration
	for _, i := range r.integrations {
		if i.Status == "certified" {
			out = append(out, i)
		}
	}
	return out
}

// Summary returns per-category counts for dashboards.
func (r *Registry) Summary() map[string]int {
	out := map[string]int{}
	for _, i := range r.integrations {
		out[string(i.Category)]++
	}
	out["total"] = len(r.integrations)
	return out
}
