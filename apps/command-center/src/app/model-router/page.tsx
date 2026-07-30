"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const routerStats = [
  { label: "Total Requests (24h)", value: "156,230" },
  { label: "Models Available", value: "24" },
  { label: "Avg Latency", value: "215ms" },
  { label: "Cost Saved (24h)", value: "$342.50" },
];

const routes = [
  { id: "route-001", name: "Customer Support", strategy: "cost-optimized", primary: "GPT-4o-mini", fallback: "Claude-3-Haiku", cost: "$0.003/req", latency: "120ms", success: 99.8 },
  { id: "route-002", name: "Code Generation", strategy: "capability", primary: "Claude-3.5-Sonnet", fallback: "GPT-4o", cost: "$0.012/req", latency: "850ms", success: 99.5 },
  { id: "route-003", name: "Data Analysis", strategy: "latency", primary: "GPT-4o", fallback: "Llama-3.1-70b", cost: "$0.01/req", latency: "450ms", success: 99.7 },
  { id: "route-004", name: "Content Moderation", strategy: "safety", primary: "Moderation-API", fallback: "Claude-3.5", cost: "$0.001/req", latency: "95ms", success: 99.9 },
  { id: "route-005", name: "Translation", strategy: "cost-optimized", primary: "Gemini-Flash", fallback: "GPT-4o-mini", cost: "$0.002/req", latency: "180ms", success: 99.4 },
  { id: "route-006", name: "Research Assistant", strategy: "quality", primary: "Claude-3.5-Sonnet", fallback: "GPT-4o", cost: "$0.015/req", latency: "920ms", success: 99.3 },
];

const models = [
  { name: "GPT-4o", status: "healthy", load: 42, cost: 0.01, latency: 450 },
  { name: "GPT-4o-mini", status: "healthy", load: 68, cost: 0.003, latency: 120 },
  { name: "Claude-3.5-Sonnet", status: "healthy", load: 28, cost: 0.012, latency: 850 },
  { name: "Claude-3-Haiku", status: "healthy", load: 15, cost: 0.002, latency: 95 },
  { name: "Llama-3.1-70b", status: "degraded", load: 55, cost: 0.002, latency: 1100 },
  { name: "Gemini-Flash", status: "healthy", load: 22, cost: 0.002, latency: 180 },
];

export default function ModelRouterPage() {
  return (
    <AppPage title="Model Router" subtitle="Smart routing of AI requests based on cost, latency, capability, and availability">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {routerStats.map((s) => (
          <Card key={s.label}>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">{s.label}</CardTitle></CardHeader>
            <CardContent><p className="text-2xl font-bold">{s.value}</p></CardContent>
          </Card>
        ))}
      </div>

      <Card className="mb-6">
        <CardHeader><CardTitle>Routing Rules</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {routes.map((r) => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{r.name}</span>
                    <Badge variant="secondary" className="text-[10px]">{r.strategy}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Primary: {r.primary}</span>
                    <span>Fallback: {r.fallback}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-right">
                  <div><p className="font-medium">{r.cost}</p><p className="text-muted-foreground">cost</p></div>
                  <div><p className="font-medium">{r.latency}</p><p className="text-muted-foreground">latency</p></div>
                  <div><p className="font-medium text-emerald-500">{r.success}%</p><p className="text-muted-foreground">success</p></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Model Health</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {models.map((m) => (
              <div key={m.name} className="p-4 rounded-lg bg-muted/50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm">{m.name}</h4>
                  <Badge variant={m.status === "healthy" ? "secondary" : "destructive"} className="text-[10px]">{m.status}</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                  <div><span className="block font-medium text-foreground">{m.load}%</span>Load</div>
                  <div><span className="block font-medium text-foreground">${(m.cost * 1000).toFixed(1)}/1K</span>Cost</div>
                  <div><span className="block font-medium text-foreground">{m.latency}ms</span>Latency</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
