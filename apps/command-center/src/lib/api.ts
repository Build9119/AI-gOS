const API_BASE = "/api/v1";

async function fetchJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, init || {});
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
  return res.json();
}

// ─── Types ───────────────────────────────────────────────────────────────
export interface Asset { id: string; name: string; type: string; description: string; owner: string; department: string; risk_score: number; trust_score: number; compliance_score: number; status: string; version: string; model_type: string; monthly_cost: number; tokens_used: number; requests_count: number; }
export interface AssetStats { total_assets: number; active_assets: number; avg_risk_score: number; avg_trust_score: number; total_monthly_spend: number; shadow_ai_count: number; total_agents: number; active_agents: number; }
export interface Connector { id: string; name: string; provider: string; status: string; assets_found: number; is_active: boolean; }
export interface Integration { id: string; name: string; provider: string; status: string; category: string; description: string; scope?: string[]; config?: Record<string, unknown>; assets_found: number; last_sync?: string; config_complete: boolean; health: string; }
export interface Policy { id: string; name: string; description: string; framework: string; status: string; severity: string; triggers: string[]; affected_assets: number; }
export interface AuditEvent { id: string; event_type: string; actor: string; action: string; resource_type: string; status: string; message: string; }
export interface Threat { id: string; type: string; severity: string; status: string; source: string; description: string; mitigated: boolean; }
export interface Agent { id: string; name: string; type: string; model: string; status: string; tools: string[]; }
export interface Model { id: string; name: string; provider: string; status: string; }
export interface Workflow { id: string; name: string; status: string; trigger: string; }
export interface Prompt { id: string; name: string; category: string; status: string; }
export interface AgentHealth { total: number; running: number; stopped: number; error: number; }

export interface Control { id: string; name: string; description: string; framework: string; status: string; score: number; affected_assets?: string[]; }
export interface FrameworkStatus { framework: string; score: number; status: string; controls: Control[]; failing_count: number; at_risk_count: number; }
export interface AttentionItem { id: string; title: string; description: string; severity: string; category: string; framework?: string; affected_assets?: string[]; recommended_action: string; drilldown_path?: string; }
export interface InsightsResponse { frameworks: FrameworkStatus[]; attention_items: AttentionItem[]; optimizations: { name: string; category: string; potential_savings_monthly: number; effort: string; description: string }[]; summary: Record<string, number>; }
export interface ExecutiveKPIs { ai_roi: number; ai_roi_annual: number; annual_ai_spend: number; estimated_business_value: number; cost_savings_ytd: number; cost_savings_rate: number; shadow_ai_discovered: number; shadow_ai_by_department: Record<string, number>; compliance_trend: { label: string; value: number }[]; spend_trend: { label: string; value: number }[]; roi_trend: { label: string; value: number }[]; monthly_savings: { label: string; value: number }[]; }
export interface CopilotResponse { query: string; intent: string; summary: string; data?: Record<string, unknown>; rows?: Record<string, unknown>[]; columns?: string[]; report?: string; follow_up?: string[]; chart_type?: string; }

// ─── Inventory Service (:8080) ─────────────────────────────────────────────
export const inventory = {
  health: () => fetchJSON<{status:string}>("/health"),
  stats: () => fetchJSON<AssetStats>("/stats"),
  insights: () => fetchJSON<InsightsResponse>("/insights"),
  kpi: () => fetchJSON<ExecutiveKPIs>("/kpi"),
  copilot: (query: string) => fetchJSON<CopilotResponse>(`/copilot?q=${encodeURIComponent(query)}`),
  assets: (params?: {type?:string;department?:string;status?:string;search?:string}) => {
    const qs = new URLSearchParams();
    if (params?.type) qs.set("type", params.type);
    if (params?.department) qs.set("department", params.department);
    if (params?.status) qs.set("status", params.status);
    if (params?.search) qs.set("search", params.search);
    return fetchJSON<{assets:Asset[]; total:number}>(`/assets${qs.toString() ? `?${qs.toString()}` : ""}`);
  },
};

// ─── Discovery Service (:8081) ─────────────────────────────────────────────
export const discovery = {
  health: () => fetchJSON<{status:string}>("/discovery/health"),
  connectors: () => fetchJSON<{connectors:Connector[]}>("/discovery/connectors"),
  results: (source?: string, status?: string) => {
    const qs = new URLSearchParams();
    if (source) qs.set("source", source);
    if (status) qs.set("status", status);
    return fetchJSON<{results:any[]; total:number}>(`/discovery/results${qs.toString() ? `?${qs.toString()}` : ""}`);
  },
  shadow: () => fetchJSON<{total_shadow:number; shadow_assets:any[]}>("/discovery/shadow"),
};

// ─── Policy Service (:8082) ───────────────────────────────────────────────
export const policy = {
  health: () => fetchJSON<{status:string}>("/policies/health"),
  list: () => fetchJSON<{policies:Policy[]; total:number}>("/policies"),
  evaluate: (assetId: string, action: string) =>
    fetchJSON<{allowed:boolean; decision:string; reason:string}>(`/policies/evaluate`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({asset_id: assetId, action}),
    }),
};

// ─── Audit Service (:8083) ────────────────────────────────────────────────
export const audit = {
  health: () => fetchJSON<{status:string}>("/audit/health"),
  events: () => fetchJSON<{events:AuditEvent[]; total:number}>("/audit/events"),
};

// ─── Security Service (:8084) ─────────────────────────────────────────────
export const security = {
  health: () => fetchJSON<{status:string}>("/security/health"),
  threats: () => fetchJSON<{threats:Threat[]; total:number}>("/security/threats"),
  summary: () => fetchJSON<any>("/security/summary"),
};

// ─── Agent Runtime (:8085) ─────────────────────────────────────────────────
export const agents = {
  health: () => fetchJSON<AgentHealth>("/agents/health"),
  list: () => fetchJSON<Agent[]>("/agents"),
};

// ─── Model Runtime (:8086) ────────────────────────────────────────────────
export const models = {
  health: () => fetchJSON<{status:string;model_count:number}>("/models/health"),
  list: () => fetchJSON<{models:Model[]; total:number}>("/models"),
};

// ─── Workflow Runtime (:8087) ─────────────────────────────────────────────
export const workflows = {
  health: () => fetchJSON<{status:string;workflow_count:number}>("/workflows/health"),
  list: () => fetchJSON<{workflows:Workflow[]; total:number}>("/workflows"),
};

// ─── Prompt Runtime (:8088) ───────────────────────────────────────────────
export const prompts = {
  health: () => fetchJSON<{status:string;prompt_count:number}>("/prompts/health"),
  list: () => fetchJSON<{prompts:Prompt[]; total:number}>("/prompts"),
};

// ─── Connector Hub (:8089) ────────────────────────────────────────────────
export const connectors = {
  health: () => fetchJSON<{status:string}>("/connectors/health"),
  list: () => fetchJSON<{connectors:Connector[]}>("/connectors"),
};

export const integrations = {
  list: () => fetchJSON<{integrations:Integration[]; total_count:number; connected:number; disconnected:number}>("/integrations"),
  get: (id: string) => fetchJSON<Integration>(`/integrations/${id}`),
  connect: (id: string) => fetchJSON<{message:string; integration:Integration}>(`/integrations/${id}/connect`, { method: "POST" }),
  disconnect: (id: string) => fetchJSON<{message:string; integration:Integration}>(`/integrations/${id}/disconnect`, { method: "POST" }),
  sync: (id: string) => fetchJSON<{message:string; integration:Integration}>(`/integrations/${id}/sync`, { method: "POST" }),
  saveConfig: (id: string, config: Record<string, string>) =>
    fetchJSON<{message:string; integration:Integration}>(`/integrations/${id}/config`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    }),
};

// ─── Data Layer (:8090) ───────────────────────────────────────────────────
export const data = {
  health: () => fetchJSON<{status:string}>("/data/health"),
  knowledge: () => fetchJSON<{knowledge:any[]; total:number}>("/data/knowledge"),
  models: () => fetchJSON<{models:any[]; total:number}>("/data/models"),
  agents: () => fetchJSON<{agents:any[]; total:number}>("/data/agents"),
  prompts: () => fetchJSON<{prompts:any[]; total:number}>("/data/prompts"),
  telemetry: (assetId?: string) => {
    if (assetId) return fetchJSON<{telemetry:any[]; total:number}>(`/data/telemetry?asset_id=${assetId}`);
    return fetchJSON<{telemetry:any[]; total:number}>("/data/telemetry");
  },
  vectorDbs: () => fetchJSON<{vector_databases:any[]; total:number}>("/data/vector-dbs"),
};
