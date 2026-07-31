package integrations

import (
	"context"
	"fmt"
)

// ModelProvider defines a vendor-neutral LLM provider adapter.
// AI-GOS orchestrates and governs model calls through this interface so that
// OpenAI, Anthropic, Google, Meta, Mistral, Cohere, xAI, Ollama, and vLLM are
// interchangeable behind a single contract.
type ModelProvider interface {
	// Name returns the canonical provider identifier (e.g. "openai", "ollama").
	Name() string
	// Models lists the models available on this provider.
	Models(ctx context.Context) ([]string, error)
	// Supports reports capability support for a model (inference, embeddings, tools).
	Supports(ctx context.Context, model string, capability Capability) (bool, error)
	// Health returns provider reachability and latency classification.
	Health(ctx context.Context) (Healthy bool, latencyClass string, err error)
}

// modelProviderAdapter wraps a provider definition with live metadata.
type modelProviderAdapter struct {
	integration Integration
	models      []string
}

// BaseModelProviderConfig is the standard shape for provider credentials resolution.
type BaseModelProviderConfig struct {
	ProviderID  string `json:"provider_id"`
	SecretKey   string `json:"secret_key,omitempty"`   // key in the configured SecretsManager
	BaseURL     string `json:"base_url,omitempty"`     // for self-hosted (Ollama/vLLM)
	DefaultModel string `json:"default_model,omitempty"`
}

// RegisteredModelProviders enumerates the certified provider adapters.
func RegisteredModelProviders() []BaseModelProviderConfig {
	return []BaseModelProviderConfig{
		{ProviderID: "openai", DefaultModel: "gpt-4o"},
		{ProviderID: "anthropic", DefaultModel: "claude-3-5-sonnet"},
		{ProviderID: "google-gemini", DefaultModel: "gemini-1.5-pro"},
		{ProviderID: "meta-llama", DefaultModel: "llama-3.1-70b"},
		{ProviderID: "mistral", DefaultModel: "mistral-large-latest"},
		{ProviderID: "cohere", DefaultModel: "command-r-plus"},
		{ProviderID: "xai-grok", DefaultModel: "grok-2"},
		{ProviderID: "ollama", DefaultModel: "llama3.1", BaseURL: "http://localhost:11434"},
		{ProviderID: "vllm", DefaultModel: "meta-llama/Llama-3.1-8B-Instruct", BaseURL: "http://localhost:8000"},
	}
}

// ResolveModelProvider returns the adapter for a provider ID, or a clear error
// listing supported providers.
func ResolveModelProvider(id string) (*BaseModelProviderConfig, error) {
	for _, p := range RegisteredModelProviders() {
		if p.ProviderID == id {
			cfg := p
			return &cfg, nil
		}
	}
	return nil, fmt.Errorf("unsupported model provider %q; supported: openai, anthropic, google-gemini, meta-llama, mistral, cohere, xai-grok, ollama, vllm", id)
}

// modelProviderAdapter is reserved for future live-sync implementations; it
// satisfies the ModelProvider interface shape.
var _ = modelProviderAdapter{}
