package api

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/ai-gos/integrations"
	"github.com/ai-gos/marketplace-service/internal/db"
)

type RestHandler struct {
	store    *db.MemoryStore
	registry *integrations.Registry
}

func NewRestHandler(store *db.MemoryStore) *RestHandler {
	return &RestHandler{store: store, registry: integrations.NewRegistry()}
}

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/marketplace/health", h.health)
	mux.HandleFunc("GET /api/v1/marketplace/agents", h.listAgents)
	mux.HandleFunc("GET /api/v1/marketplace/models", h.listModels)
	mux.HandleFunc("GET /api/v1/marketplace/integrations", h.listIntegrations)
	mux.HandleFunc("GET /api/v1/marketplace/integration-catalog", h.listIntegrationCatalog)
	mux.HandleFunc("GET /api/v1/marketplace/popular", h.getPopular)
	mux.HandleFunc("GET /api/v1/marketplace/stats", h.getStats)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "marketplace-service"})
}

func (h *RestHandler) listAgents(w http.ResponseWriter, r *http.Request) {
	agents := h.store.ListAgents()
	writeJSON(w, http.StatusOK, map[string]interface{}{"agents": agents, "total": len(agents)})
}

func (h *RestHandler) listModels(w http.ResponseWriter, r *http.Request) {
	models := h.store.ListModels()
	writeJSON(w, http.StatusOK, map[string]interface{}{"models": models, "total": len(models)})
}

func (h *RestHandler) listIntegrations(w http.ResponseWriter, r *http.Request) {
	integrations := h.store.ListIntegrations()
	writeJSON(w, http.StatusOK, map[string]interface{}{"integrations": integrations, "total": len(integrations)})
}

func (h *RestHandler) listIntegrationCatalog(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"catalog":   h.registry.All(),
		"summary":   h.registry.Summary(),
		"certified": len(h.registry.Certified()),
	})
}

func (h *RestHandler) getPopular(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, h.store.GetPopular())
}

func (h *RestHandler) getStats(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, h.store.GetStats())
}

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
