package api

import (
	"encoding/json"
	"log"
	"net/http"
	"strings"

	"github.com/ai-gos/connector-hub/internal/db"
)

// RESTHandler holds dependencies for the REST API.
type RESTHandler struct {
	svc *ConnectorService
}

// NewRESTHandler creates a new REST handler.
func NewRESTHandler(svc *ConnectorService) *RESTHandler {
	return &RESTHandler{svc: svc}
}

// writeJSON marshals v to JSON and writes it as the HTTP response with CORS headers.
func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(v); err != nil {
		log.Printf("error encoding JSON response: %v", err)
	}
}

// writeError sends a JSON error response.
func writeError(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}

// RegisterRoutes attaches all REST endpoints to the given mux.
func (h *RESTHandler) RegisterRoutes(mux *http.ServeMux) {
	mux.HandleFunc("/api/v1/connectors", h.handleConnectors)
	mux.HandleFunc("/api/v1/connectors/", h.handleConnectorsPath)
	mux.HandleFunc("/api/v1/connectors/health", h.handleHealth)
	mux.HandleFunc("/api/v1/integrations", h.handleIntegrations)
	mux.HandleFunc("/api/v1/integrations/", h.handleIntegrationsPath)
}

// handleIntegrations handles /api/v1/integrations (list).
func (h *RESTHandler) handleIntegrations(w http.ResponseWriter, r *http.Request) {
	if r.Method == http.MethodOptions {
		writeJSON(w, http.StatusOK, nil)
		return
	}
	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	integrations := h.svc.ListIntegrations()
	writeJSON(w, http.StatusOK, map[string]any{
		"integrations":   integrations,
		"total_count":    len(integrations),
		"connected":      countStatus(integrations, "connected"),
		"disconnected":   countStatus(integrations, "disconnected"),
	})
}

// handleIntegrationsPath handles sub-paths under /api/v1/integrations/.
func (h *RESTHandler) handleIntegrationsPath(w http.ResponseWriter, r *http.Request) {
	if r.Method == http.MethodOptions {
		writeJSON(w, http.StatusOK, nil)
		return
	}
	path := strings.TrimPrefix(r.URL.Path, "/api/v1/integrations/")
	if path == "" {
		h.handleIntegrations(w, r)
		return
	}
	parts := strings.SplitN(path, "/", 2)
	id := parts[0]
	action := ""
	if len(parts) == 2 {
		action = parts[1]
	}

	switch action {
	case "connect":
		if r.Method != http.MethodPost {
			writeError(w, http.StatusMethodNotAllowed, "method not allowed")
			return
		}
		integ, err := h.svc.ConnectIntegration(id)
		if err != nil {
			writeError(w, http.StatusNotFound, err.Error())
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"message": "integration connected", "integration": integ})
		return
	case "disconnect":
		if r.Method != http.MethodPost {
			writeError(w, http.StatusMethodNotAllowed, "method not allowed")
			return
		}
		integ, err := h.svc.DisconnectIntegration(id)
		if err != nil {
			writeError(w, http.StatusNotFound, err.Error())
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"message": "integration disconnected", "integration": integ})
		return
	case "sync":
		if r.Method != http.MethodPost {
			writeError(w, http.StatusMethodNotAllowed, "method not allowed")
			return
		}
		integ, err := h.svc.SyncIntegration(id)
		if err != nil {
			writeError(w, http.StatusNotFound, err.Error())
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"message": "integration synced", "integration": integ})
		return
	case "config":
		if r.Method != http.MethodPut && r.Method != http.MethodPost {
			writeError(w, http.StatusMethodNotAllowed, "method not allowed")
			return
		}
		var cfg map[string]interface{}
		if err := json.NewDecoder(r.Body).Decode(&cfg); err != nil {
			writeError(w, http.StatusBadRequest, "invalid JSON body: "+err.Error())
			return
		}
		integ, err := h.svc.SaveIntegrationConfig(id, cfg)
		if err != nil {
			writeError(w, http.StatusNotFound, err.Error())
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"message": "configuration saved", "integration": integ})
		return
	}

	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	integ, err := h.svc.GetIntegration(id)
	if err != nil {
		writeError(w, http.StatusNotFound, err.Error())
		return
	}
	writeJSON(w, http.StatusOK, integ)
}

func countStatus(integrations []db.Integration, status string) int {
	n := 0
	for _, i := range integrations {
		if i.Status == status {
			n++
		}
	}
	return n
}

// handleConnectors handles /api/v1/connectors (no trailing path).
func (h *RESTHandler) handleConnectors(w http.ResponseWriter, r *http.Request) {
	if r.Method == http.MethodOptions {
		writeJSON(w, http.StatusOK, nil)
		return
	}

	// POST /api/v1/connectors/scan
	if r.Method == http.MethodPost {
		h.handleScan(w, r)
		return
	}

	// GET /api/v1/connectors (list all, include shadow AI count)
	connectors := h.svc.ListConnectors()
	shadowAI := h.svc.GetShadowAI()

	resp := map[string]any{
		"connectors":        connectors,
		"total_count":       len(connectors),
		"shadow_ai_count":   len(shadowAI),
	}
	writeJSON(w, http.StatusOK, resp)
}

// handleConnectorsPath handles sub-paths under /api/v1/connectors/.
func (h *RESTHandler) handleConnectorsPath(w http.ResponseWriter, r *http.Request) {
	if r.Method == http.MethodOptions {
		writeJSON(w, http.StatusOK, nil)
		return
	}

	path := strings.TrimPrefix(r.URL.Path, "/api/v1/connectors/")

	switch {
	case path == "discovery":
		h.handleDiscovery(w, r)
	case path == "shadow":
		h.handleShadowAI(w, r)
	case path == "scan":
		h.handleScan(w, r)
	case path == "health":
		h.handleHealth(w, r)
	default:
		// Treat as /api/v1/connectors/{id}
		h.handleGetConnector(w, r, path)
	}
}

// handleGetConnector returns a single connector by ID.
func (h *RESTHandler) handleGetConnector(w http.ResponseWriter, r *http.Request, id string) {
	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	conn, err := h.svc.GetConnector(id)
	if err != nil {
		writeError(w, http.StatusNotFound, err.Error())
		return
	}
	writeJSON(w, http.StatusOK, conn)
}

// handleDiscovery returns discovery results with optional source and type filters.
func (h *RESTHandler) handleDiscovery(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	source := r.URL.Query().Get("source")
	assetType := r.URL.Query().Get("type")
	results := h.svc.ListDiscoveryResults(source, assetType)
	resp := map[string]any{
		"discovery_results": results,
		"total_count":       len(results),
	}
	writeJSON(w, http.StatusOK, resp)
}

// handleShadowAI returns all shadow AI findings.
func (h *RESTHandler) handleShadowAI(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	results := h.svc.GetShadowAI()
	resp := map[string]any{
		"shadow_ai_findings": results,
		"total_count":        len(results),
	}
	writeJSON(w, http.StatusOK, resp)
}

// scanRequest is the JSON body for the scan endpoint.
type scanRequest struct {
	ConnectorID string   `json:"connector_id"`
	ScanTypes   []string `json:"scan_types"`
}

// handleScan triggers a scan on a connector.
func (h *RESTHandler) handleScan(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeError(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	var req scanRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON body: "+err.Error())
		return
	}
	if req.ConnectorID == "" {
		writeError(w, http.StatusBadRequest, "connector_id is required")
		return
	}
	conn, err := h.svc.RunScan(r.Context(), req.ConnectorID, req.ScanTypes)
	if err != nil {
		writeError(w, http.StatusNotFound, err.Error())
		return
	}
	resp := map[string]any{
		"message":   "scan completed",
		"connector": conn,
	}
	writeJSON(w, http.StatusOK, resp)
}

// handleHealth returns a simple health check.
func (h *RESTHandler) handleHealth(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"status":    "ok",
		"service":   "connector-hub",
		"version":   "0.1.0",
	})
}