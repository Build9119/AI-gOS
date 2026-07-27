package api

import (
	"encoding/json"
	"net/http"

	"github.com/ai-gos/discovery-service/internal/db"
)

type RestHandler struct{ store *db.MemoryStore }

func NewRestHandler(store *db.MemoryStore) *RestHandler { return &RestHandler{store: store} }

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/discovery/connectors", h.listConnectors)
	mux.HandleFunc("POST /api/v1/discovery/run", h.runDiscovery)
	mux.HandleFunc("GET /api/v1/discovery/results", h.getResults)
	mux.HandleFunc("GET /api/v1/discovery/shadow", h.getShadowAI)
	mux.HandleFunc("GET /api/v1/discovery/health", h.health)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "discovery-service"})
}

func (h *RestHandler) listConnectors(w http.ResponseWriter, r *http.Request) {
	connectors := h.store.ListConnectors()
	writeJSON(w, http.StatusOK, map[string]interface{}{"connectors": connectors})
}

func (h *RestHandler) runDiscovery(w http.ResponseWriter, r *http.Request) {
	var req struct {
		ConnectorId string   `json:"connector_id"`
		ScanTypes   []string `json:"scan_types"`
	}
	json.NewDecoder(r.Body).Decode(&req)
	res := h.store.RunDiscovery(req.ConnectorId, req.ScanTypes)
	writeJSON(w, http.StatusOK, res)
}

func (h *RestHandler) getResults(w http.ResponseWriter, r *http.Request) {
	results, total := h.store.GetResults(r.URL.Query().Get("source"), r.URL.Query().Get("status"))
	writeJSON(w, http.StatusOK, map[string]interface{}{"results": results, "total": total})
}

func (h *RestHandler) getShadowAI(w http.ResponseWriter, r *http.Request) {
	shadow, deptMap := h.store.GetShadowAI()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"total_shadow":  len(shadow),
		"shadow_assets": shadow,
		"by_department": deptMap,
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
