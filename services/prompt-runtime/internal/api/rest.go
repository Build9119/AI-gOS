package api

import (
	"encoding/json"
	"net/http"

	"github.com/ai-gos/prompt-runtime/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type RestHandler struct{ store *db.MemoryStore }

func NewRestHandler(store *db.MemoryStore) *RestHandler { return &RestHandler{store: store} }

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/prompts", h.listPrompts)
	mux.HandleFunc("POST /api/v1/prompts", h.createPrompt)
	mux.HandleFunc("GET /api/v1/prompts/{id}", h.getPrompt)
	mux.HandleFunc("POST /api/v1/prompts/evaluate", h.evaluatePrompt)
	mux.HandleFunc("GET /api/v1/prompts/health", h.health)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	res := h.store.Health()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"status":       res.Status,
		"service":      res.Service,
		"prompt_count": res.PromptCount,
	})
}

func (h *RestHandler) listPrompts(w http.ResponseWriter, r *http.Request) {
	prompts := h.store.ListPrompts()
	writeJSON(w, http.StatusOK, map[string]interface{}{"prompts": prompts, "total": len(prompts)})
}

func (h *RestHandler) getPrompt(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	prompt := h.store.GetPrompt(id)
	if prompt == nil {
		writeJSON(w, http.StatusNotFound, map[string]string{"error": "prompt not found"})
		return
	}
	writeJSON(w, http.StatusOK, prompt)
}

func (h *RestHandler) createPrompt(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Name      string   `json:"name"`
		Content   string   `json:"content"`
		Category  string   `json:"category"`
		Variables []string `json:"variables"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid request body"})
		return
	}
	prompt := h.store.CreatePrompt(&pb.CreatePromptRequest{
		Name:      req.Name,
		Content:   req.Content,
		Category:  req.Category,
		Variables: req.Variables,
	})
	writeJSON(w, http.StatusCreated, prompt)
}

func (h *RestHandler) evaluatePrompt(w http.ResponseWriter, r *http.Request) {
	var req struct {
		PromptId  string            `json:"prompt_id"`
		Input     string            `json:"input"`
		Variables map[string]string `json:"variables"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid request body"})
		return
	}
	res := h.store.EvaluatePrompt(req.PromptId, req.Input, req.Variables)
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"rendered": res.Rendered,
		"score":    res.Score,
		"warnings": res.Warnings,
	})
}

func writeJSON(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}
