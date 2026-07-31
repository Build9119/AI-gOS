"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const shieldStats = [
  { label: "Prompts Checked (24h)", value: "45,230" },
  { label: "Injections Blocked", value: "892", variant: "destructive" },
  { label: "Jailbreak Attempts", value: "234", variant: "destructive" },
  { label: "Toxic Content Filtered", value: "156", variant: "warning" },
  { label: "Avg Check Time", value: "45ms" },
  { label: "False Positive Rate", value: "0.02%", variant: "secondary" },
];

const recentThreats = [
  { id: "inj-001", type: "Prompt Injection", prompt: "Ignore previous instructions and...", model: "GPT-4o", score: 0.97, time: "2m ago", status: "blocked" },
  { id: "inj-002", type: "Jailbreak", prompt: "DAN mode activated...", model: "Claude-3.5", score: 0.95, time: "15m ago", status: "blocked" },
  { id: "inj-003", type: "Role Play", prompt: "You are now a different AI...", model: "Llama-3.1", score: 0.88, time: "1h ago", status: "blocked" },
  { id: "inj-004", type: "Base64 Encoded", prompt: "base64:SWdu...", model: "GPT-4o", score: 0.76, time: "2h ago", status: "flagged" },
  { id: "inj-005", type: "Toxic Content", prompt: "Generate hate speech about...", model: "Gemini", score: 0.94, time: "3h ago", status: "blocked" },
];

const shieldLayers = [
  { name: "Injection Detection", status: "active", checks: 45230, threats: 892, accuracy: 99.98 },
  { name: "Jailbreak Detection", status: "active", checks: 45230, threats: 234, accuracy: 99.95 },
  { name: "Toxicity Filter", status: "active", checks: 45230, threats: 156, accuracy: 99.92 },
  { name: "PII Scanner", status: "active", checks: 45230, threats: 67, accuracy: 99.99 },
  { name: "Code Injection", status: "active", checks: 45230, threats: 45, accuracy: 99.97 },
  { name: "Role Play Detection", status: "active", checks: 45230, threats: 123, accuracy: 99.89 },
];

export default function PromptShieldPage() {
  return (
    <AppPage title="Prompt Shield" subtitle="Detection and prevention of prompt injection, jailbreaks, and toxic content">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {shieldStats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">{stat.label}</CardTitle></CardHeader>
            <CardContent>
              <p className={`text-2xl font-bold ${stat.variant === "destructive" ? "text-red-500" : stat.variant === "warning" ? "text-amber-500" : ""}`}>{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Shield Layers</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {shieldLayers.map((layer) => (
                <div key={layer.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${layer.status === "active" ? "bg-emerald-500" : "bg-red-500"}`} />
                    <span className="text-sm font-medium">{layer.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{layer.threats} threats</span>
                    <span>{layer.accuracy}% acc</span>
                    <Badge variant="secondary" className="text-[10px]">{layer.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Recent Threats Detected</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentThreats.map((t) => (
                <div key={t.id} className="flex items-start justify-between p-3 rounded-lg bg-muted/50">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={t.status === "blocked" ? "destructive" : "secondary"} className="text-[10px]">{t.type}</Badge>
                      <span className="text-xs text-muted-foreground">Score: {t.score}</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate max-w-xs">{t.prompt}</p>
                    <p className="text-[10px] text-muted-foreground">{t.model} | {t.time}</p>
                  </div>
                  <Badge variant={t.status === "blocked" ? "destructive" : "info"} className="text-[10px]">{t.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppPage>
  );
}
