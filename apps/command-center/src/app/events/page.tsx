"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const hourlyEvents = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}h`,
  events: Math.floor(50 + Math.sin(i / 3) * 30 + Math.random() * 20),
  processed: Math.floor(48 + Math.sin(i / 3) * 28 + Math.random() * 18),
}));

const eventTypes = [
  { type: "discovery.asset_found", count: 1245, trend: "+12%" },
  { type: "policy.violation", count: 567, trend: "+5%" },
  { type: "security.threat", count: 234, trend: "-8%" },
  { type: "model.deployed", count: 89, trend: "+22%" },
  { type: "workflow.completed", count: 3456, trend: "+15%" },
  { type: "cost.anomaly", count: 34, trend: "-12%" },
];

const recentEvents = [
  { id: "evt-1001", type: "security.threat", source: "prompt-shield", severity: "critical", summary: "Jailbreak attempt detected", time: "2m ago" },
  { id: "evt-1002", type: "policy.violation", source: "policy-engine", severity: "high", summary: "GDPR compliance violation: data retention", time: "5m ago" },
  { id: "evt-1003", type: "model.deployed", source: "model-runtime", severity: "info", summary: "GPT-4o-mini deployed to production", time: "12m ago" },
  { id: "evt-1004", type: "workflow.completed", source: "workflow-engine", severity: "info", summary: "Compliance scan completed: 42 assets OK", time: "18m ago" },
  { id: "evt-1005", type: "cost.anomaly", source: "analytics", severity: "warning", summary: "Unusual spending spike on GPT-4o", time: "25m ago" },
  { id: "evt-1006", type: "discovery.asset_found", source: "discovery", severity: "info", summary: "New shadow AI detected in Engineering", time: "30m ago" },
];

const rules = [
  { name: "Critical Severity Alert", condition: "severity == critical", actions: "Slack + PagerDuty", status: "active" },
  { name: "Policy Violation Escalation", condition: "risk_score > 0.7", actions: "Email Compliance", status: "active" },
  { name: "Model Degradation", condition: "accuracy_drop > 5%", actions: "Rollback trigger", status: "active" },
  { name: "Cost Anomaly", condition: "cost_spike > 50%", actions: "Finance notification", status: "paused" },
];

export default function EventsPage() {
  return (
    <AppPage title="Event Engine" subtitle="Event-driven orchestration, pub/sub, and webhook dispatch">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Events (24h)</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">12,456</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Active Rules</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">3</p><p className="text-xs text-amber-500 mt-1">1 paused</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Webhooks Configured</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">5</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Processing Rate</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">99.8%</p><p className="text-xs text-emerald-500 mt-1">518/sec</p></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Event Stream (24h)</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyEvents}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="hour" tick={{ fontSize: 10 }} interval={3} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="events" stroke="#3b82f6" strokeWidth={2} name="Events" />
                <Line type="monotone" dataKey="processed" stroke="#22c55e" strokeWidth={2} name="Processed" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Event Type Distribution</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={eventTypes} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="type" type="category" tick={{ fontSize: 10 }} width={120} />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Recent Events</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentEvents.map((e) => (
                <div key={e.id} className="flex items-start justify-between p-3 rounded-lg bg-muted/50">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={e.severity === "critical" ? "destructive" : e.severity === "high" ? "default" : e.severity === "warning" ? "secondary" : "info"} className="text-[10px]">{e.severity}</Badge>
                      <span className="text-xs text-muted-foreground">{e.source}</span>
                    </div>
                    <p className="text-xs">{e.summary}</p>
                    <p className="text-[10px] text-muted-foreground">{e.time}</p>
                  </div>
                  <Badge variant="info" className="text-[10px]">{e.type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Active Rules</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {rules.map((r) => (
                <div key={r.name} className="p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{r.name}</span>
                    <Badge variant={r.status === "active" ? "secondary" : "info"} className="text-[10px]">{r.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Condition: {r.condition}</p>
                  <p className="text-xs text-muted-foreground">Actions: {r.actions}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppPage>
  );
}
