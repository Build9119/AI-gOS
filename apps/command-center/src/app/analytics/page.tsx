"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts";

const usageTrend = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  tokens: +(8000000 + i * 2000000 + Math.random() * 1000000).toFixed(0),
  requests: +(45000 + i * 8000 + Math.random() * 5000).toFixed(0),
  users: +(120 + i * 15 + Math.random() * 10).toFixed(0),
}));

const modelUsage = [
  { model: "GPT-4o", tokens: 125000000, requests: 425000, users: 89, cost: 12500 },
  { model: "Claude-3.5", tokens: 87000000, requests: 298000, users: 67, cost: 10440 },
  { model: "Llama-3.1-70b", tokens: 52000000, requests: 178000, users: 45, cost: 1040 },
  { model: "Gemini-Flash", tokens: 34000000, requests: 256000, users: 34, cost: 680 },
  { model: "GPT-4o-mini", tokens: 28000000, requests: 345000, users: 56, cost: 840 },
  { model: "Mistral-Large", tokens: 20000000, requests: 89000, users: 23, cost: 600 },
];

export default function AIAnalyticsPage() {
  return (
    <AppPage title="AI Analytics" subtitle="Usage patterns, adoption trends, and model performance analytics">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Tokens (30d)</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">346M</p><p className="text-xs text-emerald-500 mt-1">+18.2% vs prev month</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Requests</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">1.59M</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Active Users</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">314</p><p className="text-xs text-emerald-500 mt-1">+22.1% month over month</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Avg Tokens/Request</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">217</p></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Usage Trend</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="tokens" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} name="Tokens" />
                <Area type="monotone" dataKey="requests" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} name="Requests" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Model Usage Breakdown</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelUsage} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="model" type="category" tick={{ fontSize: 12 }} width={100} />
                <Tooltip />
                <Bar dataKey="tokens" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Tokens" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Model Analytics</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {modelUsage.map((m) => (
              <div key={m.model} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex-1">
                  <span className="font-medium text-sm">{m.model}</span>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                    <span>{m.users} users</span>
                    <span>{m.requests.toLocaleString()} req</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-right">
                  <div><p className="font-medium">{(m.tokens / 1000000).toFixed(0)}M</p><p className="text-muted-foreground">tokens</p></div>
                  <div><p className="font-medium">${m.cost.toLocaleString()}</p><p className="text-muted-foreground">cost</p></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
