package api

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/ai-gos/event-engine-service/internal/db"
)

type RestHandler struct {
	store *db.MemoryStore
}

func NewRestHandler(store *db.MemoryStore) *RestHandler {
	return &RestHandler{store: store}
}

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/events/health", h.health)
	mux.HandleFunc("GET /api/v1/events", h.listEvents)
	mux.HandleFunc("GET /api/v1/events/{id}", h.getEvent)
	mux.HandleFunc("GET /api/v1/events/rules", h.listRules)
	mux.HandleFunc("GET /api/v1/events/webhooks", h.listWebhooks)
	mux.HandleFunc("GET /api/v1/events/stats", h.getStats)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "event-engine-service"})
}

func (h *RestHandler) listEvents(w http.ResponseWriter, r *http.Request) {
	events := h.store.ListEvents()
	writeJSON(w, http.StatusOK, map[string]interface{}{"events": events, "total": len(events)})
}

func (h *RestHandler) getEvent(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	event, ok := h.store.GetEvent(id)
	if !ok {
		writeJSON(w, http.StatusNotFound, map[string]string{"error": "event not found"})
		return
	}
	writeJSON(w, http.StatusOK, event)
}

func (h *RestHandler) listRules(w http.ResponseWriter, r *http.Request) {
	rules := h.store.ListRules()
	writeJSON(w, http.StatusOK, map[string]interface{}{"rules": rules, "total": len(rules)})
}

func (h *RestHandler) listWebhooks(w http.ResponseWriter, r *http.Request) {
	webhooks := h.store.ListWebhooks()
	writeJSON(w, http.StatusOK, map[string]interface{}{"webhooks": webhooks, "total": len(webhooks)})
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
