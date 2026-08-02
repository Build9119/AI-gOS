package api

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/ai-gos/inventory-service/internal/db"
	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type RestHandler struct {
	store *db.MemoryStore
}

func NewRestHandler(store *db.MemoryStore) *RestHandler {
	return &RestHandler{store: store}
}

func (h *RestHandler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/v1/assets", h.listAssets)
	mux.HandleFunc("GET /api/v1/assets/{id}", h.getAsset)
	mux.HandleFunc("POST /api/v1/assets", h.createAsset)
	mux.HandleFunc("GET /api/v1/stats", h.getStats)
	mux.HandleFunc("GET /api/v1/insights", h.getInsights)
	mux.HandleFunc("GET /api/v1/kpi", h.getKPI)
	mux.HandleFunc("GET /api/v1/copilot", h.queryCopilot)
	mux.HandleFunc("POST /api/v1/copilot", h.queryCopilot)
	mux.HandleFunc("GET /api/v1/health", h.health)
}

func (h *RestHandler) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok", "service": "inventory-service"})
}

func (h *RestHandler) listAssets(w http.ResponseWriter, r *http.Request) {
	assets, total := h.store.ListAssets(
		r.URL.Query().Get("type"),
		r.URL.Query().Get("department"),
		r.URL.Query().Get("status"),
		r.URL.Query().Get("search"),
	)

	assetsJSON := make([]map[string]interface{}, 0, len(assets))
	for _, a := range assets {
		assetsJSON = append(assetsJSON, assetToMap(a))
	}

	writeJSON(w, http.StatusOK, map[string]interface{}{
		"assets": assetsJSON,
		"total":  total,
	})
}

func (h *RestHandler) getAsset(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	asset, ok := h.store.GetAsset(id)
	if !ok {
		writeJSON(w, http.StatusNotFound, map[string]string{"error": "asset not found"})
		return
	}
	writeJSON(w, http.StatusOK, assetToMap(asset))
}

func (h *RestHandler) createAsset(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Name        string `json:"name"`
		Type        string `json:"type"`
		Description string `json:"description"`
		Owner       string `json:"owner"`
		Department  string `json:"department"`
		ModelType   string `json:"model_type"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid request"})
		return
	}

	asset := h.store.CreateAssetRaw(req.Name, req.Type, req.Description, req.Owner, req.Department, req.ModelType)
	writeJSON(w, http.StatusCreated, assetToMap(asset))
}

func (h *RestHandler) getStats(w http.ResponseWriter, r *http.Request) {
	stats := h.store.GetStats()
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"total_assets":        stats.TotalAssets,
		"active_assets":       stats.ActiveAssets,
		"avg_risk_score":      stats.AvgRiskScore,
		"avg_trust_score":     stats.AvgTrustScore,
		"total_monthly_spend": stats.TotalMonthlySpend,
		"shadow_ai_count":     stats.ShadowAiCount,
		"total_agents":        stats.TotalAgents,
		"active_agents":       stats.ActiveAgents,
	})
}

func (h *RestHandler) getInsights(w http.ResponseWriter, r *http.Request) {
	insights := h.store.GetInsights()
	writeJSON(w, http.StatusOK, insights)
}

func (h *RestHandler) getKPI(w http.ResponseWriter, r *http.Request) {
	kpi := h.store.GetExecutiveKPIs()
	writeJSON(w, http.StatusOK, kpi)
}

func (h *RestHandler) queryCopilot(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query().Get("q")
	if query == "" {
		var req struct {
			Query string `json:"query"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err == nil {
			query = req.Query
		}
	}
	if query == "" {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "missing 'q' query parameter"})
		return
	}
	resp := h.store.QueryCopilot(query)
	writeJSON(w, http.StatusOK, resp)
}

func assetToMap(a *pb.AIAsset) map[string]interface{} {
	return map[string]interface{}{
		"id":               a.Id,
		"name":             a.Name,
		"type":             a.Type,
		"description":      a.Description,
		"owner":            a.Owner,
		"department":       a.Department,
		"risk_score":       a.RiskScore,
		"trust_score":      a.TrustScore,
		"compliance_score": a.ComplianceScore,
		"status":           a.Status,
		"version":          a.Version,
		"model_type":       a.ModelType,
		"monthly_cost":     a.MonthlyCost,
		"tokens_used":      a.TokensUsed,
		"requests_count":   a.RequestsCount,
		"created_at":       a.CreatedAt,
		"last_active":      a.LastActive,
	}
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
