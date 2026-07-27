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
	prompts map[string]*pb.Prompt
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{
		prompts: make(map[string]*pb.Prompt),
	}
}

func (s *MemoryStore) Seed() {
	entries := []struct {
		name, content, category, status string
		version, usageCount             int32
		variables                       []string
	}{
		{
			name: "System Prompt Base", category: "system", status: "active", version: 3, usageCount: 15420,
			content:   "You are an AI assistant integrated into the AI-GOS platform. You help users with {task} using {tools}. Respond in {language}.",
			variables: []string{"task", "tools", "language"},
		},
		{
			name: "Guardrail - Content Safety", category: "guardrail", status: "active", version: 5, usageCount: 89200,
			content:   "Analyze the following input for harmful content: {input}. Return a safety score from 0.0 to 1.0. Flag categories: {categories}.",
			variables: []string{"input", "categories"},
		},
		{
			name: "Persona - Technical Support", category: "persona", status: "active", version: 2, usageCount: 3200,
			content:   "You are a senior technical support engineer specializing in {domain}. Guide the user through {issue} step by step. Use {tone} tone.",
			variables: []string{"domain", "issue", "tone"},
		},
		{
			name: "Output Formatter - JSON", category: "formatter", status: "active", version: 4, usageCount: 28500,
			content:   "Format the response as a JSON object with the following schema: {schema}. Ensure all required fields {required_fields} are present.",
			variables: []string{"schema", "required_fields"},
		},
		{
			name: "Agent Orchestrator Prompt", category: "orchestrator", status: "active", version: 2, usageCount: 7800,
			content:   "You are an agent orchestrator. Decompose the user request '{request}' into subtasks. Assign each subtask to {agents}. Return a plan.",
			variables: []string{"request", "agents"},
		},
		{
			name: "Code Review Prompt", category: "code", status: "active", version: 3, usageCount: 12000,
			content:   "Review the following {language} code for bugs, security issues, and best practices:\n```{language}\n{code}\n```\nFocus on: {focus_areas}.",
			variables: []string{"language", "code", "focus_areas"},
		},
		{
			name: "Data Extraction Template", category: "extraction", status: "active", version: 2, usageCount: 9400,
			content:   "Extract the following fields from the text: {fields}. Source text: {text}. Return results as {format}. Handle {edge_cases}.",
			variables: []string{"fields", "text", "format", "edge_cases"},
		},
		{
			name: "Summarization Base", category: "summarization", status: "active", version: 4, usageCount: 22100,
			content:   "Summarize the following {content_type} in {max_words} words or less. Focus on key points: {key_points}. Target audience: {audience}.",
			variables: []string{"content_type", "max_words", "key_points", "audience"},
		},
		{
			name: "Guardrail - PII Detection", category: "guardrail", status: "active", version: 3, usageCount: 65400,
			content:   "Scan the content for PII: {content}. Detect: {pii_types}. Return locations of findings and risk level.",
			variables: []string{"content", "pii_types"},
		},
		{
			name: "Multi-Agent Coordination", category: "orchestrator", status: "active", version: 1, usageCount: 3400,
			content:   "Coordinate between {agent_count} agents: {agent_list}. Goal: {goal}. Communication protocol: {protocol}. Aggregate results.",
			variables: []string{"agent_count", "agent_list", "goal", "protocol"},
		},
		{
			name: "Persona - Data Analyst", category: "persona", status: "draft", version: 1, usageCount: 890,
			content:   "You are a data analyst with expertise in {tools}. Analyze {dataset} and provide insights. Visualize using {viz_type}. Explain in {detail_level}.",
			variables: []string{"tools", "dataset", "viz_type", "detail_level"},
		},
		{
			name: "Output Formatter - Markdown", category: "formatter", status: "active", version: 2, usageCount: 17800,
			content:   "Convert the response to markdown format. Structure: {structure}. Include {elements}. Use {style} style for code blocks.",
			variables: []string{"structure", "elements", "style"},
		},
	}
	for i, e := range entries {
		id := fmt.Sprintf("pmt-%08x", i+1)
		s.prompts[id] = &pb.Prompt{
			Id:         id,
			Name:       e.name,
			Content:    e.content,
			Version:    e.version,
			Status:     e.status,
			Category:   e.category,
			UsageCount: e.usageCount,
			Variables:  e.variables,
			CreatedAt:  time.Now().Add(-time.Duration(rand.Intn(720)) * time.Hour).Format(time.RFC3339),
		}
	}
}

func (s *MemoryStore) ListPrompts() []*pb.Prompt {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var out []*pb.Prompt
	for _, p := range s.prompts {
		out = append(out, p)
	}
	return out
}

func (s *MemoryStore) GetPrompt(id string) *pb.Prompt {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.prompts[id]
}

func (s *MemoryStore) CreatePrompt(req *pb.CreatePromptRequest) *pb.Prompt {
	s.mu.Lock()
	defer s.mu.Unlock()
	id := fmt.Sprintf("pmt-%08x", len(s.prompts)+1)
	prompt := &pb.Prompt{
		Id:         id,
		Name:       req.Name,
		Content:    req.Content,
		Version:    1,
		Status:     "draft",
		Category:   req.Category,
		UsageCount: 0,
		Variables:  req.Variables,
		CreatedAt:  time.Now().Format(time.RFC3339),
	}
	s.prompts[id] = prompt
	return prompt
}

func (s *MemoryStore) EvaluatePrompt(promptId, input string, variables map[string]string) *pb.EvaluatePromptResponse {
	s.mu.RLock()
	prompt, ok := s.prompts[promptId]
	s.mu.RUnlock()
	if !ok {
		return &pb.EvaluatePromptResponse{
			Rendered: "",
			Score:    0,
			Warnings: []string{"prompt not found"},
		}
	}
	_ = prompt
	warnings := []string{}
	if len(variables) > 0 {
		for _, v := range prompt.Variables {
			if _, ok := variables[v]; !ok && v != "input" {
				warnings = append(warnings, fmt.Sprintf("missing variable: %s", v))
			}
		}
	}
	score := float32(0.85 + rand.Float64()*0.15)
	if len(warnings) > 0 {
		score = float32(0.5 + rand.Float64()*0.3)
	}
	return &pb.EvaluatePromptResponse{
		Rendered: fmt.Sprintf("[rendered-%s]", promptId),
		Score:    score,
		Warnings: warnings,
	}
}

func (s *MemoryStore) Health() *pb.PromptHealthCheckResponse {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return &pb.PromptHealthCheckResponse{
		Status:       "ok",
		Service:      "prompt-runtime",
		PromptCount:  int32(len(s.prompts)),
	}
}
