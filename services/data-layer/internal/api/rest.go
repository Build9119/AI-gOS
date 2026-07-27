package api

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/ai-gos/data-layer/internal/db"
)

type RestHandler struct {
	store *db.MemoryStore
}

func NewRestHandler(store *db.MemoryStore) *RestHandler {
	return &RestHandler{store: store}
}

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/data/knowledge", h.listKnowledge)
	mux.HandleFunc("GET /api/v1/data/telemetry", h.listTelemetry)
	mux.HandleFunc("GET /api/v1/data/models", h.listModels)
	mux.HandleFunc("GET /api/v1/data/agents", h.listAgents)
	mux.HandleFunc("GET /api/v1/data/prompts", h.listPrompts)
	mux.HandleFunc("GET /api/v1/data/vector-dbs", h.listVectorDBs)
	mux.HandleFunc("GET /api/v1/data/health", h.health)
}

// ----- Handlers -------------------------------------------------------------

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "data-layer"})
}

func (h *RestHandler) listKnowledge(w http.ResponseWriter, r *http.Request) {
	items, total := h.store.ListKnowledge()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"knowledge": items,
		"total":     total,
	})
}

func (h *RestHandler) listTelemetry(w http.ResponseWriter, r *http.Request) {
	assetID := r.URL.Query().Get("asset_id")
	from := r.URL.Query().Get("from")
	to := r.URL.Query().Get("to")
	records, total := h.store.ListTelemetry(assetID, from, to)
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"telemetry": records,
		"total":     total,
	})
}

func (h *RestHandler) listModels(w http.ResponseWriter, r *http.Request) {
	items, total := h.store.ListModels()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"models": items,
		"total":  total,
	})
}

func (h *RestHandler) listAgents(w http.ResponseWriter, r *http.Request) {
	items, total := h.store.ListAgents()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"agents": items,
		"total":  total,
	})
}

func (h *RestHandler) listPrompts(w http.ResponseWriter, r *http.Request) {
	items, total := h.store.ListPrompts()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"prompts": items,
		"total":   total,
	})
}

func (h *RestHandler) listVectorDBs(w http.ResponseWriter, r *http.Request) {
	items, total := h.store.ListVectorDBs()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"vector_dbs": items,
		"total":      total,
	})
}

// ----- Helpers --------------------------------------------------------------

func writeJSON(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(data); err != nil {
		log.Printf("Error encoding JSON: %v", err)
	}
}