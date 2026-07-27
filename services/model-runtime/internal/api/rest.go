package api

import (
	"encoding/json"
	"net/http"

	"github.com/ai-gos/model-runtime/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type RestHandler struct{ store *db.MemoryStore }

func NewRestHandler(store *db.MemoryStore) *RestHandler { return &RestHandler{store: store} }

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/models", h.listModels)
	mux.HandleFunc("GET /api/v1/models/{id}", h.getModel)
	mux.HandleFunc("POST /api/v1/models/deploy", h.deployModel)
	mux.HandleFunc("GET /api/v1/models/health", h.health)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	res := h.store.Health()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"status":      res.Status,
		"service":     res.Service,
		"model_count": res.ModelCount,
	})
}

func (h *RestHandler) listModels(w http.ResponseWriter, r *http.Request) {
	models := h.store.ListModels()
	writeJSON(w, http.StatusOK, map[string]interface{}{"models": models, "total": len(models)})
}

func (h *RestHandler) getModel(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	model := h.store.GetModel(id)
	if model == nil {
		writeJSON(w, http.StatusNotFound, map[string]string{"error": "model not found"})
		return
	}
	writeJSON(w, http.StatusOK, model)
}

func (h *RestHandler) deployModel(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Name     string `json:"name"`
		Provider string `json:"provider"`
		Version  string `json:"version"`
		Status   string `json:"status"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid request body"})
		return
	}
	model := h.store.DeployModel(&pb.DeployModelRequest{
		Name:     req.Name,
		Provider: req.Provider,
		Version:  req.Version,
		Status:   req.Status,
	})
	writeJSON(w, http.StatusCreated, map[string]interface{}{
		"model":   model,
		"message": "Model deployed successfully",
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
