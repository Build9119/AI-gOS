package api

import (
	"encoding/json"
	"net/http"

	"github.com/ai-gos/workflow-runtime/internal/db"
)

type RestHandler struct{ store *db.MemoryStore }

func NewRestHandler(store *db.MemoryStore) *RestHandler { return &RestHandler{store: store} }

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("POST /api/v1/workflows/trigger", h.triggerWorkflow)
	mux.HandleFunc("GET /api/v1/workflows", h.listWorkflows)
	mux.HandleFunc("GET /api/v1/workflows/{id}", h.getWorkflow)
	mux.HandleFunc("GET /api/v1/workflows/health", h.health)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	res := h.store.Health()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"status":         res.Status,
		"service":        res.Service,
		"workflow_count": res.WorkflowCount,
	})
}

func (h *RestHandler) listWorkflows(w http.ResponseWriter, r *http.Request) {
	workflows := h.store.ListWorkflows()
	writeJSON(w, http.StatusOK, map[string]interface{}{"workflows": workflows, "total": len(workflows)})
}

func (h *RestHandler) getWorkflow(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	wf := h.store.GetWorkflow(id)
	if wf == nil {
		writeJSON(w, http.StatusNotFound, map[string]string{"error": "workflow not found"})
		return
	}
	writeJSON(w, http.StatusOK, wf)
}

func (h *RestHandler) triggerWorkflow(w http.ResponseWriter, r *http.Request) {
	var req struct {
		WorkflowId string            `json:"workflow_id"`
		Params     map[string]string `json:"params"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid request body"})
		return
	}
	res := h.store.TriggerWorkflow(req.WorkflowId)
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"run_id":  res.RunId,
		"status":  res.Status,
		"message": res.Message,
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
