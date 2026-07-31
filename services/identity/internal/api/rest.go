package api

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/ai-gos/identity-service/internal/db"
	"github.com/ai-gos/integrations"
)

type RestHandler struct {
	store *db.MemoryStore
}

func NewRestHandler(store *db.MemoryStore) *RestHandler {
	return &RestHandler{store: store}
}

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/identity/health", h.health)
	mux.HandleFunc("GET /api/v1/identity/users", h.listUsers)
	mux.HandleFunc("GET /api/v1/identity/users/{id}", h.getUser)
	mux.HandleFunc("GET /api/v1/identity/roles", h.listRoles)
	mux.HandleFunc("GET /api/v1/identity/api-keys", h.listAPIKeys)
	mux.HandleFunc("GET /api/v1/identity/stats", h.getStats)
	mux.HandleFunc("GET /api/v1/identity/id-providers", h.listIDProviders)
}

// listIDProviders returns the certified identity-provider integrations
// (Okta, Ping, Keycloak, Entra ID) backed by OIDC / SAML 2.0 / SCIM.
func (h *RestHandler) listIDProviders(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"id_providers": integrations.WellKnownIDPs(),
	})
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "identity-service"})
}

func (h *RestHandler) listUsers(w http.ResponseWriter, r *http.Request) {
	users := h.store.ListUsers()
	writeJSON(w, http.StatusOK, map[string]interface{}{"users": users, "total": len(users)})
}

func (h *RestHandler) getUser(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	user, ok := h.store.GetUser(id)
	if !ok {
		writeJSON(w, http.StatusNotFound, map[string]string{"error": "user not found"})
		return
	}
	writeJSON(w, http.StatusOK, user)
}

func (h *RestHandler) listRoles(w http.ResponseWriter, r *http.Request) {
	roles := h.store.ListRoles()
	writeJSON(w, http.StatusOK, map[string]interface{}{"roles": roles, "total": len(roles)})
}

func (h *RestHandler) listAPIKeys(w http.ResponseWriter, r *http.Request) {
	keys := h.store.ListAPIKeys()
	writeJSON(w, http.StatusOK, map[string]interface{}{"api_keys": keys, "total": len(keys)})
}

func (h *RestHandler) getStats(w http.ResponseWriter, r *http.Request) {
	stats := h.store.GetStats()
	writeJSON(w, http.StatusOK, stats)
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
