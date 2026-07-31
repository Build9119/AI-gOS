"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts";

const lifecycleStages = [
  { stage: "Design", count: 12, active: 8, icon: "design", time: "2.3d" },
  { stage: "Development", count: 18, active: 12, icon: "dev", time: "5.1d" },
  { stage: "Testing", count: 22, active: 15, icon: "test", time: "3.7d" },
  { stage: "Review", count: 14, active: 9, icon: "review", time: "1.8d" },
  { stage: "Deployment", count: 8, active: 6, icon: "deploy", time: "0.5d" },
  { stage: "Monitoring", count: 45, active: 45, icon: "monitor", time: "ongoing" },
  { stage: "Retirement", count: 3, active: 2, icon: "retire", time: "1.2d" },
];

const trendData = Array.from({ length: 6 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i],
  newAssets: [8, 12, 15, 10, 18, 14][i],
  retired: [2, 3, 1, 4, 2, 3][i],
  total: [42, 51, 65, 71, 87, 98][i],
}));

const phaseData = [
  { name: "In Design", value: 8, color: "#3b82f6" },
  { name: "In Development", value: 12, color: "#8b5cf6" },
  { name: "In Testing", value: 15, color: "#f59e0b" },
  { name: "In Review", value: 9, color: "#ef4444" },
  { name: "In Production", value: 45, color: "#22c55e" },
  { name: "Retiring", value: 2, color: "#6b7280" },
];

export default function AILifecyclePage() {
  return (
    <AppPage
      title="AI Lifecycle Management"
      subtitle="End-to-end lifecycle tracking for all AI systems"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total AI Assets</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">98</p><p className="text-xs text-emerald-500 mt-1">+12.6% this quarter</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">In Production</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">45</p><p className="text-xs text-emerald-500 mt-1">45.9% of total</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Avg Time to Production</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">13.4d</p><p className="text-xs text-amber-500 mt-1">+2.1d vs target</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Pending Review</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">9</p><p className="text-xs text-amber-500 mt-1">Requires attention</p></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Lifecycle Pipeline</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lifecycleStages.map((s) => (
                <div key={s.stage} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${s.stage === "Monitoring" ? "bg-emerald-500" : s.stage === "Retirement" ? "bg-red-500" : "bg-blue-500"}`} />
                    <span className="font-medium text-sm">{s.stage}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">{s.count} items</span>
                    <span className="text-muted-foreground">{s.active} active</span>
                    <Badge variant="info" className="text-xs">{s.time}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Phase Distribution</CardTitle></CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={phaseData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={100} />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Asset Growth Trend</CardTitle></CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="total" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} name="Total" />
              <Area type="monotone" dataKey="newAssets" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} name="New Assets" />
              <Area type="monotone" dataKey="retired" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} name="Retired" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </AppPage>
  );
}
