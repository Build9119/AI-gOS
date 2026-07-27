package api

import (
	"encoding/json"
	"net/http"

	"github.com/ai-gos/agent-runtime/internal/db"
)

type RestHandler struct{ store *db.MemoryStore }

func NewRestHandler(store *db.MemoryStore) *RestHandler { return &RestHandler{store: store} }

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/agents", h.list)
	mux.HandleFunc("GET /api/v1/agents/{id}", h.get)
	mux.HandleFunc("POST /api/v1/agents/deploy", h.deploy)
	mux.HandleFunc("DELETE /api/v1/agents/{id}", h.remove)
	mux.HandleFunc("POST /api/v1/agents/{id}/stop", h.stop)
	mux.HandleFunc("POST /api/v1/agents/{id}/start", h.start)
	mux.HandleFunc("GET /api/v1/agents/health", h.health)
}
func (h *RestHandler) list(w http.ResponseWriter, r *http.Request)    { writeJSON(w, 200, h.store.List()) }
func (h *RestHandler) health(w http.ResponseWriter, r *http.Request)   { writeJSON(w, 200, h.store.Health()) }
func (h *RestHandler) get(w http.ResponseWriter, r *http.Request) {
	a, ok := h.store.Get(r.PathValue("id"))
	if !ok { writeJSON(w, 404, map[string]string{"error": "not found"}); return }
	writeJSON(w, 200, a)
}
func (h *RestHandler) deploy(w http.ResponseWriter, r *http.Request) {
	var req struct{ Name, Type, Model string }
	json.NewDecoder(r.Body).Decode(&req)
	writeJSON(w, 201, h.store.Deploy(req.Name, req.Type, req.Model))
}
func (h *RestHandler) remove(w http.ResponseWriter, r *http.Request) { writeJSON(w, 200, map[string]bool{"deleted": h.store.Remove(r.PathValue("id"))}) }
func (h *RestHandler) stop(w http.ResponseWriter, r *http.Request) {
	a := h.store.SetStatus(r.PathValue("id"), "stopped")
	if a == nil { writeJSON(w, 404, map[string]string{"error": "not found"}); return }
	writeJSON(w, 200, a)
}
func (h *RestHandler) start(w http.ResponseWriter, r *http.Request) {
	a := h.store.SetStatus(r.PathValue("id"), "running")
	if a == nil { writeJSON(w, 404, map[string]string{"error": "not found"}); return }
	writeJSON(w, 200, a)
}
func writeJSON(w http.ResponseWriter, s int, d interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.WriteHeader(s); json.NewEncoder(w).Encode(d)
}
