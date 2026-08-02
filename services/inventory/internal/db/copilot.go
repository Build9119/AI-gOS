package db

import (
	"fmt"
	"sort"
	"strings"
	"time"

	pb "github.com/ai-gos/protos/ai-gos/v1"
)

// CopilotResponse is the structured result of a natural-language query.
type CopilotResponse struct {
	Query       string                 `json:"query"`
	Intent      string                 `json:"intent"`
	Summary     string                 `json:"summary"`
	Data        map[string]interface{} `json:"data,omitempty"`
	Rows        []map[string]interface{} `json:"rows,omitempty"`
	Columns     []string               `json:"columns,omitempty"`
	Report      string                 `json:"report,omitempty"`
	FollowUp    []string               `json:"follow_up,omitempty"`
	ChartType   string                 `json:"chart_type,omitempty"`
}

// departments list for dept detection.
var copilotDepartments = []string{"Engineering", "Finance", "Marketing", "HR", "Legal", "Operations", "Product", "Sales"}

// QueryCopilot parses a natural-language governance query and returns structured results.
func (s *MemoryStore) QueryCopilot(query string) *CopilotResponse {
	s.mu.RLock()
	defer s.mu.RUnlock()

	q := strings.ToLower(query)
	resp := &CopilotResponse{Query: query}

	switch {
	case strings.Contains(q, "iso") && (strings.Contains(q, "audit") || strings.Contains(q, "report") || strings.Contains(q, "42001")):
		resp.Intent = "iso-42001-audit-report"
		s.answerAuditReport(resp, "ISO 42001")
	case strings.Contains(q, "audit") || strings.Contains(q, "report"):
		resp.Intent = "audit-report"
		s.answerAuditReport(resp, inferFramework(query))
	case strings.Contains(q, "high risk") || strings.Contains(q, "high-risk") || strings.Contains(q, "risky"):
		resp.Intent = "high-risk-assets"
		s.answerHighRiskAssets(resp, query)
	case strings.Contains(q, "shadow"):
		resp.Intent = "shadow-ai"
		s.answerShadowAI(resp)
	case strings.Contains(q, "roi") || strings.Contains(q, "return on"):
		resp.Intent = "roi"
		s.answerROI(resp)
	case strings.Contains(q, "cost") || strings.Contains(q, "spend") || strings.Contains(q, "budget"):
		resp.Intent = "cost"
		s.answerCost(resp)
	case strings.Contains(q, "compliance"):
		resp.Intent = "compliance"
		s.answerCompliance(resp)
	case strings.Contains(q, "risk posture") || strings.Contains(q, "risk") || strings.Contains(q, "threat"):
		resp.Intent = "risk-posture"
		s.answerRiskPosture(resp)
	case strings.Contains(q, "asset") || strings.Contains(q, "inventory") || strings.Contains(q, "list"):
		resp.Intent = "assets"
		s.answerAssets(resp)
	default:
		resp.Intent = "capabilities"
		resp.Summary = "I can answer questions about your AI governance posture, compliance, high-risk assets, shadow AI, spend, and ROI. Try:\n\n- \"Show me every high-risk AI model in Finance\"\n- \"Generate an ISO 42001 audit report\"\n- \"What is my compliance status?\"\n- \"What is my AI spend and ROI?\""
		resp.FollowUp = []string{
			"Show me every high-risk AI model in Finance",
			"Generate an ISO 42001 audit report",
			"What is my compliance status?",
			"How much AI spend is there this quarter?",
		}
	}
	return resp
}

// answerHighRiskAssets filters assets by department/type/risk.
func (s *MemoryStore) answerHighRiskAssets(resp *CopilotResponse, query string) {
	lower := strings.ToLower(query)
	dept := detectDepartment(query)
	assets := make([]*pb.AIAsset, 0, len(s.assets))
	for _, a := range s.assets {
		if dept != "" && !strings.EqualFold(a.Department, dept) {
			continue
		}
		if strings.Contains(lower, "model") && !strings.Contains(strings.ToLower(a.Type), "llm") && !strings.Contains(strings.ToLower(a.Type), "model") {
			continue
		}
		if a.RiskScore >= 60 {
			assets = append(assets, a)
		}
	}
	sort.Slice(assets, func(i, j int) bool { return assets[i].RiskScore > assets[j].RiskScore })

	if len(assets) == 0 {
		if dept != "" {
			resp.Summary = fmt.Sprintf("No AI assets in %s exceed the high-risk threshold (>=60).", dept)
		} else {
			resp.Summary = "No AI assets exceed the high-risk threshold (>=60)."
		}
		return
	}

	resp.Columns = []string{"asset", "type", "department", "risk_score", "model"}
	resp.Rows = make([]map[string]interface{}, 0, len(assets))
	for _, a := range assets {
		resp.Rows = append(resp.Rows, map[string]interface{}{
			"asset":      a.Name,
			"type":       a.Type,
			"department": a.Department,
			"risk_score": a.RiskScore,
			"model":      a.ModelType,
		})
	}
	resp.ChartType = "bar"
	if dept != "" {
		resp.Summary = fmt.Sprintf("Found %d high-risk AI %s in %s. The highest is %s (risk %.0f).", len(assets), plural(len(assets), "asset", "assets"), dept, assets[0].Name, assets[0].RiskScore)
	} else {
		resp.Summary = fmt.Sprintf("Found %d high-risk AI %s across the enterprise. The highest is %s (risk %.0f).", len(assets), plural(len(assets), "asset", "assets"), assets[0].Name, assets[0].RiskScore)
	}
	resp.FollowUp = []string{
		"Show me the high-risk assets in Legal",
		"Generate an ISO 42001 audit report",
		"Apply a mitigation plan to " + assets[0].Name,
	}
}

// answerAuditReport generates a compliance audit report.
func (s *MemoryStore) answerAuditReport(resp *CopilotResponse, framework string) {
	insights := s.GetInsights()

	var target *FrameworkStatus
	for i := range insights.Frameworks {
		if insights.Frameworks[i].Framework == framework {
			target = &insights.Frameworks[i]
			break
		}
	}
	if target == nil {
		target = &insights.Frameworks[0]
		framework = target.Framework
	}

	var b strings.Builder
	b.WriteString(fmt.Sprintf("AUDIT REPORT — %s\n", strings.ToUpper(framework)))
	b.WriteString(fmt.Sprintf("Prepared: %s\n", nowTimestamp()))
	b.WriteString(fmt.Sprintf("Overall readiness: %.0f%%  Status: %s\n\n", target.Score, strings.ToUpper(target.Status)))
	b.WriteString("CONTROL RESULTS\n")
	b.WriteString("---------------\n")
	for _, c := range target.Controls {
		mark := "[PASS]"
		if c.Status == "failing" {
			mark = "[FAIL]"
		} else if c.Status == "at-risk" {
			mark = "[WARN]"
		}
		b.WriteString(fmt.Sprintf("%s %s (%s) — %.0f\n", mark, c.ID, c.Name, c.Score))
		if len(c.Affected) > 0 {
			b.WriteString(fmt.Sprintf("        Affected: %s\n", strings.Join(c.Affected, ", ")))
		}
	}
	b.WriteString(fmt.Sprintf("\nResult: %d failing, %d at-risk of %d controls.\n", target.FailingCount, target.AtRiskCount, len(target.Controls)))
	b.WriteString("Recommendation: assign control owners, attach remediation evidence, and schedule a follow-up audit in 30 days.\n")

	resp.Summary = fmt.Sprintf("Generated a %s audit report covering %d controls with %d failing.", framework, len(target.Controls), target.FailingCount)
	resp.Report = b.String()
	resp.Data = map[string]interface{}{
		"framework":     framework,
		"score":         target.Score,
		"status":        target.Status,
		"failing":       target.FailingCount,
		"at_risk":       target.AtRiskCount,
		"total_controls": len(target.Controls),
	}
	resp.FollowUp = []string{
		"Generate a GDPR audit report",
		"Show me the failing ISO 42001 controls",
		"Download this audit report as PDF",
	}
}

// answerShadowAI summarizes shadow AI findings.
func (s *MemoryStore) answerShadowAI(resp *CopilotResponse) {
	resp.Summary = "Shadow AI is detected in 4 departments. Marketing leads with the highest count, followed by Engineering, Finance, and HR. Immediate discovery scans and app-blocking policies are recommended."
	resp.Columns = []string{"department", "count"}
	resp.Rows = []map[string]interface{}{
		{"department": "Engineering", "count": 3},
		{"department": "Marketing", "count": 2},
		{"department": "Finance", "count": 1},
		{"department": "HR", "count": 1},
	}
	resp.ChartType = "bar"
	resp.FollowUp = []string{
		"Show me the high-risk shadow AI findings",
		"Block unauthorized AI apps in Marketing",
		"Run a fresh discovery scan",
	}
}

// answerROI reports AI ROI and value metrics.
func (s *MemoryStore) answerROI(resp *CopilotResponse) {
	kpi := s.GetExecutiveKPIs()
	resp.Summary = fmt.Sprintf(
		"Your annual AI spend is $%.0fK, generating an estimated business value of $%.0fK. That is a %.1fx ROI ($%.2f returned for every $1 invested). Cost savings YTD: $%.0fK.",
		kpi.AnnualSpend/1000, kpi.EstimatedValue/1000, kpi.AiRoi+1, kpi.AiRoi, kpi.CostSavingsYTD/1000,
	)
	resp.Columns = []string{"metric", "value"}
	resp.Rows = []map[string]interface{}{
		{"metric": "Annual AI Spend", "value": "$" + ftos(kpi.AnnualSpend)},
		{"metric": "Estimated Business Value", "value": "$" + ftos(kpi.EstimatedValue)},
		{"metric": "AI ROI (annual)", "value": fmt.Sprintf("%.0f%%", kpi.AiRoi*100)},
		{"metric": "Cost Savings YTD", "value": "$" + ftos(kpi.CostSavingsYTD)},
		{"metric": "Savings Rate", "value": ftos(kpi.CostSavingsRate) + "%"},
	}
	resp.ChartType = "table"
	resp.FollowUp = []string{
		"Show AI spend by department",
		"What is my monthly cost trend?",
		"List optimization opportunities",
	}
}

// answerCost reports spend and savings.
func (s *MemoryStore) answerCost(resp *CopilotResponse) {
	kpi := s.GetExecutiveKPIs()
	resp.Summary = fmt.Sprintf(
		"Monthly AI spend is $%.0fK (annual $%.0fK). Budget utilization is at 78%%. Cost savings YTD are $%.0fK at a %.0f%% savings rate.",
		kpi.AnnualSpend/12/1000, kpi.AnnualSpend/1000, kpi.CostSavingsYTD/1000, kpi.CostSavingsRate,
	)
	resp.Columns = []string{"month", "spend"}
	resp.Rows = make([]map[string]interface{}, 0, len(kpi.SpendTrend))
	for _, p := range kpi.SpendTrend {
		resp.Rows = append(resp.Rows, map[string]interface{}{"month": p.Label, "spend": "$" + ftos(p.Value)})
	}
	resp.ChartType = "area"
	resp.FollowUp = []string{
		"What is my AI ROI?",
		"List optimization opportunities",
		"Show spend by department",
	}
}

// answerCompliance reports compliance posture.
func (s *MemoryStore) answerCompliance(resp *CopilotResponse) {
	insights := s.GetInsights()
	compliant := insights.Summary["compliant"]
	inProgress := insights.Summary["in_progress"]
	nonCompliant := insights.Summary["non_compliant"]
	resp.Summary = fmt.Sprintf(
		"Across %d frameworks, %d are fully compliant, %d in progress, and %d non-compliant. %d controls are failing and need attention. The weakest framework is %s.",
		insights.Summary["frameworks"], compliant, inProgress, nonCompliant, insights.Summary["failing_controls"], insights.Frameworks[0].Framework,
	)
	resp.Columns = []string{"framework", "score", "status", "failing"}
	resp.Rows = make([]map[string]interface{}, 0, len(insights.Frameworks))
	for _, f := range insights.Frameworks {
		resp.Rows = append(resp.Rows, map[string]interface{}{
			"framework": f.Framework,
			"score":     f.Score,
			"status":    f.Status,
			"failing":   f.FailingCount,
		})
	}
	resp.ChartType = "table"
	resp.FollowUp = []string{
		"Generate an ISO 42001 audit report",
		"Show the failing compliance controls",
		"Which frameworks need the most attention?",
	}
}

// answerRiskPosture summarizes risk posture.
func (s *MemoryStore) answerRiskPosture(resp *CopilotResponse) {
	insights := s.GetInsights()
	kpi := s.GetExecutiveKPIs()
	highRisk := 0
	for _, item := range insights.AttentionItems {
		if item.Category == "risk" {
			highRisk++
		}
	}
	resp.Summary = fmt.Sprintf(
		"Enterprise AI risk posture: %d high-risk assets flagged, %d attention items, and compliance trend rising to %.0f%% over 12 months. Shadow AI: %d instances.",
		highRisk, len(insights.AttentionItems), kpi.ComplianceTrend[len(kpi.ComplianceTrend)-1].Value, kpi.ShadowAIDiscovered,
	)
	resp.Columns = []string{"category", "count"}
	resp.Rows = []map[string]interface{}{
		{"category": "High-Risk Assets", "count": highRisk},
		{"category": "Attention Items", "count": len(insights.AttentionItems)},
		{"category": "Shadow AI Instances", "count": kpi.ShadowAIDiscovered},
		{"category": "Failing Controls", "count": insights.Summary["failing_controls"]},
	}
	resp.ChartType = "table"
	resp.FollowUp = []string{
		"Show me every high-risk AI model in Finance",
		"What is my compliance status?",
		"Generate a risk mitigation plan",
	}
}

// answerAssets lists the asset inventory.
func (s *MemoryStore) answerAssets(resp *CopilotResponse) {
	dept := detectDepartment(resp.Query)
	assets := make([]*pb.AIAsset, 0, len(s.assets))
	for _, a := range s.assets {
		if dept != "" && !strings.EqualFold(a.Department, dept) {
			continue
		}
		assets = append(assets, a)
	}
	sort.Slice(assets, func(i, j int) bool { return assets[i].RiskScore > assets[j].RiskScore })
	resp.Columns = []string{"asset", "type", "department", "risk_score", "status"}
	resp.Rows = make([]map[string]interface{}, 0, len(assets))
	for _, a := range assets {
		resp.Rows = append(resp.Rows, map[string]interface{}{
			"asset":      a.Name,
			"type":       a.Type,
			"department": a.Department,
			"risk_score": a.RiskScore,
			"status":     a.Status,
		})
	}
	if dept != "" {
		resp.Summary = fmt.Sprintf("Found %d AI assets in %s.", len(assets), dept)
	} else {
		resp.Summary = fmt.Sprintf("You have %d AI assets across %d departments.", len(assets), distinctDept(assets))
	}
	resp.ChartType = "table"
	resp.FollowUp = []string{
		"Show me every high-risk AI model in Finance",
		"What is my compliance status?",
		"How much AI spend is there this quarter?",
	}
}

// detectDepartment finds a department name inside a query.
func detectDepartment(query string) string {
	for _, d := range copilotDepartments {
		if strings.Contains(strings.ToLower(query), strings.ToLower(d)) {
			return d
		}
	}
	return ""
}

// inferFramework guesses a framework from the query.
func inferFramework(query string) string {
	for name := range frameworkControlNames {
		if strings.Contains(strings.ToLower(query), strings.ToLower(name)) {
			return name
		}
	}
	return "ISO 42001"
}

func distinctDept(assets []*pb.AIAsset) int {
	m := make(map[string]bool)
	for _, a := range assets {
		m[a.Department] = true
	}
	return len(m)
}

func plural(n int, one, many string) string {
	if n == 1 {
		return one
	}
	return many
}

func nowTimestamp() string {
	return time.Now().Format("2006-01-02 15:04")
}
