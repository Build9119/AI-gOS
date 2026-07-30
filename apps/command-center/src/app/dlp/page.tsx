"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const dlpStats = [
  { category: "PII Detected", count: 1234, trend: "+12%", severity: "high" },
  { category: "PCI Data", count: 89, trend: "-5%", severity: "critical" },
  { category: "PHI Data", count: 234, trend: "+3%", severity: "critical" },
  { category: "Credentials", count: 567, trend: "-8%", severity: "high" },
  { category: "Internal Docs", count: 3456, trend: "+22%", severity: "medium" },
  { category: "Source Code", count: 789, trend: "+15%", severity: "medium" },
];

const recentIncidents = [
  { id: "dlp-001", type: "PII", data: "SSN: XXX-XX-1234", model: "GPT-4o", action: "redacted", time: "5m ago", severity: "critical" },
  { id: "dlp-002", type: "API Key", data: "sk-proj-XXXXX...", model: "Claude-3.5", action: "blocked", time: "18m ago", severity: "high" },
  { id: "dlp-003", type: "Internal Doc", data: "Q4 Strategy: Acq...", model: "GPT-4o", action: "flagged", time: "42m ago", severity: "medium" },
  { id: "dlp-004", type: "Source Code", data: "export function auth...", model: "Llama-3.1", action: "redacted", time: "1h ago", severity: "medium" },
  { id: "dlp-005", type: "PCI", data: "CC: 4532-XXXX-XXXX", model: "Gemini", action: "blocked", time: "2h ago", severity: "critical" },
];

const policies = [
  { name: "PII Redaction", scope: "All Models", action: "redact", status: "active", violations: 1234 },
  { name: "PCI Blocking", scope: "All Models", action: "block", status: "active", violations: 89 },
  { name: "Credential Detection", scope: "OpenAI, Anthropic", action: "block", status: "active", violations: 567 },
  { name: "Source Code Protection", scope: "External Models", action: "flag", status: "active", violations: 789 },
  { name: "Internal Document Guard", scope: "GPT-4o, Claude", action: "flag", status: "active", violations: 3456 },
];

export default function DLPPage() {
  return (
    <AppPage title="Data Loss Prevention" subtitle="Detect and prevent sensitive data leakage through AI systems">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {dlpStats.map((s) => (
          <Card key={s.category}>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">{s.category}</CardTitle></CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{s.count.toLocaleString()}</p>
              <p className={`text-xs mt-1 ${s.trend.startsWith("+") ? "text-red-500" : "text-emerald-500"}`}>{s.trend} this week</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>DLP Policies</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {policies.map((p) => (
                <div key={p.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{p.name}</span>
                      <Badge variant={p.status === "active" ? "secondary" : "info"} className="text-[10px]">{p.status}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{p.scope} | Action: {p.action}</p>
                  </div>
                  <span className="text-sm font-medium">{p.violations.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Recent DLP Incidents</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentIncidents.map((inc) => (
                <div key={inc.id} className="flex items-start justify-between p-3 rounded-lg bg-muted/50">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={inc.severity === "critical" ? "destructive" : inc.severity === "high" ? "default" : "secondary"} className="text-[10px]">{inc.type}</Badge>
                      <span className="text-xs text-muted-foreground">{inc.model}</span>
                    </div>
                    <p className="text-xs font-mono text-muted-foreground">{inc.data}</p>
                    <p className="text-[10px] text-muted-foreground">{inc.time}</p>
                  </div>
                  <Badge variant={inc.action === "blocked" ? "destructive" : inc.action === "redacted" ? "default" : "info"} className="text-[10px]">{inc.action}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppPage>
  );
}
