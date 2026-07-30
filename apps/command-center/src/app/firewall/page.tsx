"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const ruleData = [
  { name: "Content Filter", blocked: 1245, allowed: 45200, rate: 2.7 },
  { name: "Prompt Injection", blocked: 890, allowed: 46100, rate: 1.9 },
  { name: "Data Exfiltration", blocked: 234, allowed: 47000, rate: 0.5 },
  { name: "Rate Limit", blocked: 567, allowed: 46000, rate: 1.2 },
  { name: "Model Access", blocked: 123, allowed: 47800, rate: 0.3 },
  { name: "IP Allowlist", blocked: 78, allowed: 47500, rate: 0.2 },
];

const hourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}h`,
  requests: Math.floor(1800 + Math.sin(i / 4) * 800 + Math.random() * 300),
  blocked: Math.floor(20 + Math.sin(i / 3) * 15 + Math.random() * 10),
}));

export default function AIFirewallPage() {
  return (
    <AppPage title="AI Firewall" subtitle="Inline content filtering and policy enforcement for AI inference">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Requests (24h)</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">1.2M</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Blocked Requests</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">3,137</p><p className="text-xs text-red-500 mt-1">0.26% block rate</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Active Rules</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">24</p><p className="text-xs text-emerald-500 mt-1">All passing</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Avg Latency Impact</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">12ms</p><p className="text-xs text-emerald-500 mt-1">+3ms vs baseline</p></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Rule Enforcement Breakdown</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ruleData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={100} />
                <Tooltip />
                <Bar dataKey="blocked" fill="#ef4444" radius={[0, 4, 4, 0]} name="Blocked" />
                <Bar dataKey="allowed" fill="#22c55e" radius={[0, 4, 4, 0]} name="Allowed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Traffic Pattern (24h)</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="hour" tick={{ fontSize: 10 }} interval={3} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="requests" stroke="#3b82f6" strokeWidth={2} name="Requests" />
                <Line type="monotone" dataKey="blocked" stroke="#ef4444" strokeWidth={2} name="Blocked" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Active Firewall Rules</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ruleData.map((rule) => (
              <div key={rule.name} className="p-4 rounded-lg bg-muted/50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm">{rule.name}</h4>
                  <Badge variant={rule.rate < 0.5 ? "secondary" : rule.rate < 2 ? "default" : "destructive"} className="text-[10px]">{rule.rate}%</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{rule.blocked.toLocaleString()} blocked / {rule.allowed.toLocaleString()} allowed</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
