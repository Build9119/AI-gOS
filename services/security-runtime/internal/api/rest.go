package api

import (
	"encoding/json"
	"net/http"

	"github.com/ai-gos/security-runtime/internal/db"
)

type RestHandler struct{ store *db.MemoryStore }

func NewRestHandler(store *db.MemoryStore) *RestHandler { return &RestHandler{store: store} }

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("POST /api/v1/security/check-prompt", h.checkPrompt)
	mux.HandleFunc("POST /api/v1/security/check-response", h.checkResponse)
	mux.HandleFunc("GET /api/v1/security/threats", h.listThreats)
	mux.HandleFunc("GET /api/v1/security/summary", h.getSummary)
	mux.HandleFunc("GET /api/v1/security/health", h.health)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "security-runtime"})
}

func (h *RestHandler) checkPrompt(w http.ResponseWriter, r *http.Request) {
	var req struct {
		PromptText string   `json:"prompt_text"`
		AssetId    string   `json:"asset_id"`
		UserId     string   `json:"user_id"`
		Context    []string `json:"context"`
	}
	json.NewDecoder(r.Body).Decode(&req)
	res := h.store.CheckPrompt(nil)
	writeJSON(w, http.StatusOK, res)
}

func (h *RestHandler) checkResponse(w http.ResponseWriter, r *http.Request) {
	var req struct {
		ResponseText string `json:"response_text"`
		AssetId      string `json:"asset_id"`
	}
	json.NewDecoder(r.Body).Decode(&req)
	res := h.store.CheckResponse(nil)
	writeJSON(w, http.StatusOK, res)
}

func (h *RestHandler) listThreats(w http.ResponseWriter, r *http.Request) {
	threats, total := h.store.ListThreats(
		r.URL.Query().Get("severity"),
		r.URL.Query().Get("status"),
		r.URL.Query().Get("type"))
	writeJSON(w, http.StatusOK, map[string]interface{}{"threats": threats, "total": total})
}

func (h *RestHandler) getSummary(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, h.store.GetThreatSummary())
}

func writeJSON(w http.ResponseWriter, s int, d interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.WriteHeader(s)
	json.NewEncoder(w).Encode(d)
}
