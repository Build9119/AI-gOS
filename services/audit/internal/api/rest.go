package api

import (
	"encoding/json"
	"net/http"

	"github.com/ai-gos/audit-service/internal/db"
)

type RestHandler struct{ store *db.MemoryStore }

func NewRestHandler(store *db.MemoryStore) *RestHandler { return &RestHandler{store: store} }

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("POST /api/v1/audit/events", h.recordEvent)
	mux.HandleFunc("GET /api/v1/audit/events", h.listEvents)
	mux.HandleFunc("GET /api/v1/audit/stats", h.getStats)
	mux.HandleFunc("GET /api/v1/audit/health", h.health)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "audit-service"})
}

func (h *RestHandler) recordEvent(w http.ResponseWriter, r *http.Request) {
	var req struct {
		EventType    string            `json:"event_type"`
		Actor        string            `json:"actor"`
		Action       string            `json:"action"`
		ResourceType string            `json:"resource_type"`
		ResourceId   string            `json:"resource_id"`
		Status       string            `json:"status"`
		Message      string            `json:"message"`
		Metadata     map[string]string `json:"metadata"`
	}
	json.NewDecoder(r.Body).Decode(&req)
	id := h.store.RecordRaw(req.EventType, req.Actor, req.Action, req.ResourceType, req.ResourceId, req.Status, req.Message)
	writeJSON(w, http.StatusCreated, map[string]interface{}{"id": id, "recorded": true})
}

func (h *RestHandler) listEvents(w http.ResponseWriter, r *http.Request) {
	events, total := h.store.ListAll()
	writeJSON(w, http.StatusOK, map[string]interface{}{"events": events, "total": total})
}

func (h *RestHandler) getStats(w http.ResponseWriter, r *http.Request) {
	stats := h.store.GetStats()
	writeJSON(w, http.StatusOK, stats)
}

func writeJSON(w http.ResponseWriter, s int, d interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.WriteHeader(s)
	json.NewEncoder(w).Encode(d)
}
