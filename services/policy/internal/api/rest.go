package api

import (
	"encoding/json"
	"net/http"

	"github.com/ai-gos/policy-service/internal/db"
)

type RestHandler struct{ store *db.MemoryStore }

func NewRestHandler(store *db.MemoryStore) *RestHandler { return &RestHandler{store: store} }

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/policies", h.listPolicies)
	mux.HandleFunc("POST /api/v1/policies/evaluate", h.evaluate)
	mux.HandleFunc("GET /api/v1/policies/health", h.health)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "policy-service"})
}

func (h *RestHandler) listPolicies(w http.ResponseWriter, r *http.Request) {
	policies, total := h.store.ListPolicies()
	writeJSON(w, http.StatusOK, map[string]interface{}{"policies": policies, "total": total})
}

func (h *RestHandler) evaluate(w http.ResponseWriter, r *http.Request) {
	var req struct {
		AssetId string            `json:"asset_id"`
		Action  string            `json:"action"`
		Context map[string]string `json:"context"`
	}
	json.NewDecoder(r.Body).Decode(&req)
	res, _ := h.store.Evaluate(req.AssetId, req.Action, req.Context)
	writeJSON(w, http.StatusOK, res)
}

func writeJSON(w http.ResponseWriter, s int, d interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
	w.WriteHeader(s)
	json.NewEncoder(w).Encode(d)
}
