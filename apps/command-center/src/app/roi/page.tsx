"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const roiMonthlyTrend = [
  { month: "Jan", cost: 85000, value: 120000, roi: 41 },
  { month: "Feb", cost: 92000, value: 140000, roi: 52 },
  { month: "Mar", cost: 98000, value: 165000, roi: 68 },
  { month: "Apr", cost: 105000, value: 178000, roi: 70 },
  { month: "May", cost: 112000, value: 195000, roi: 74 },
  { month: "Jun", cost: 118000, value: 210000, roi: 78 },
];

const deptROI = [
  { dept: "Engineering", investment: 510000, savings: 890000, roi: 74.5, productivity: 42 },
  { dept: "Marketing", investment: 218400, savings: 350000, roi: 60.3, productivity: 28 },
  { dept: "Finance", investment: 378000, savings: 620000, roi: 64.0, productivity: 35 },
  { dept: "Operations", investment: 267600, savings: 410000, roi: 53.2, productivity: 31 },
  { dept: "HR", investment: 106800, savings: 165000, roi: 54.5, productivity: 22 },
  { dept: "Legal", investment: 145200, savings: 230000, roi: 58.4, productivity: 25 },
];

const metrics = [
  { label: "Total Annual Investment", value: "$1.63M" },
  { label: "Total Annual Savings", value: "$2.67M" },
  { label: "Overall ROI", value: "65.2%", variant: "emerald" },
  { label: "Payback Period", value: "7.3 months" },
  { label: "Productivity Gain", value: "34%", variant: "emerald" },
  { label: "Cost per Token", value: "$0.000004", variant: "muted" },
];

export default function ROIPage() {
  return (
    <AppPage title="Business ROI Dashboards" subtitle="Value realization, cost-benefit analysis, and executive summaries">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {metrics.map((m) => (
          <Card key={m.label}>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">{m.label}</CardTitle></CardHeader>
            <CardContent>
              <p className={`text-xl font-bold ${m.variant === "emerald" ? "text-emerald-500" : m.variant === "muted" ? "text-muted-foreground" : ""}`}>{m.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Monthly ROI Trend</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={roiMonthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="cost" stroke="#ef4444" strokeWidth={2} name="Cost" />
                <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2} name="Value Generated" />
                <Line type="monotone" dataKey="roi" stroke="#3b82f6" strokeWidth={2} name="ROI %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Department ROI</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptROI}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="dept" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="roi" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="ROI %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Department ROI Breakdown</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {deptROI.map((d) => (
              <div key={d.dept} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex-1">
                  <span className="font-medium text-sm">{d.dept}</span>
                  <div className="text-xs text-muted-foreground mt-1">
                    Investment: ${d.investment.toLocaleString()} | Savings: ${d.savings.toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-right">
                  <div>
                    <p className="font-medium text-emerald-500">{d.roi}%</p>
                    <p className="text-muted-foreground">ROI</p>
                  </div>
                  <div>
                    <p className="font-medium">+{d.productivity}%</p>
                    <p className="text-muted-foreground">Productivity</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
