package api

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/ai-gos/analytics-service/internal/db"
)

type RestHandler struct {
	store *db.MemoryStore
}

func NewRestHandler(store *db.MemoryStore) *RestHandler {
	return &RestHandler{store: store}
}

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/analytics/health", h.health)
	mux.HandleFunc("GET /api/v1/analytics/cost", h.getCostAnalytics)
	mux.HandleFunc("GET /api/v1/analytics/performance", h.getPerformance)
	mux.HandleFunc("GET /api/v1/analytics/quality", h.getQualityScores)
	mux.HandleFunc("GET /api/v1/analytics/roi", h.getROI)
	mux.HandleFunc("GET /api/v1/analytics/dashboard", h.getDashboard)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "analytics-service"})
}

func (h *RestHandler) getCostAnalytics(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, h.store.GetCostAnalytics())
}

func (h *RestHandler) getPerformance(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, h.store.GetPerformance())
}

func (h *RestHandler) getQualityScores(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, h.store.GetQualityScores())
}

func (h *RestHandler) getROI(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, h.store.GetROI())
}

func (h *RestHandler) getDashboard(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, h.store.GetDashboardSummary())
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
