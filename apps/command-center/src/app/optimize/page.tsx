"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts";

const trendData = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  cost: +(12000 + i * 3000 + Math.random() * 2000).toFixed(0),
  accuracy: +(85 + i * 0.8 + Math.random() * 1).toFixed(1),
  hallucination: +(5.0 - i * 0.25 + (Math.random() - 0.5) * 0.5).toFixed(2),
}));

const deptCostData = [
  { dept: "Engineering", cost: 42500 }, { dept: "Marketing", cost: 18200 },
  { dept: "Finance", cost: 31500 }, { dept: "HR", cost: 8900 },
  { dept: "Operations", cost: 22300 }, { dept: "Legal", cost: 12100 },
  { dept: "Product", cost: 28700 },
];

const perfs = Array.from({ length: 12 }, (_, i) => ({
  name: `Model-${["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"][i]}`,
  latency: +(50 + Math.random() * 500).toFixed(0),
  accuracy: +(82 + Math.random() * 17).toFixed(1),
  score: +(60 + Math.random() * 38).toFixed(0),
}));

const recs = [
  { title: "Reduce model size for Atlas-GPT", category: "cost", desc: "Switch to a distilled model variant to reduce compute costs by up to 40%", effort: "medium", impact: "high", savings: 5000 },
  { title: "Optimize prompt length for Nova-LLM", category: "cost", desc: "Average prompt length exceeds optimal range. Truncating could save 25% on token costs", effort: "low", impact: "medium", savings: 3200 },
  { title: "Upgrade GPU allocation for Aurora-BERT", category: "performance", desc: "Current GPU utilization is below 40%. Rightsizing could improve efficiency", effort: "high", impact: "medium", savings: 2000 },
  { title: "Enable response caching for Odin-GenAI", category: "latency", desc: "Implement semantic caching to reduce p95 latency by 60% for repeated queries", effort: "low", impact: "high", savings: 1500 },
  { title: "Fine-tune model for Vega-ML", category: "accuracy", desc: "Domain-specific fine-tuning could improve accuracy by 5-12%", effort: "high", impact: "high", savings: 8000 },
  { title: "Hallucination guardrails for Sage-NLP", category: "quality", desc: "Implement RAG to reduce hallucination rate by up to 60%", effort: "medium", impact: "high", savings: 3000 },
];

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="glass-strong rounded-xl p-3 text-xs shadow-lg">
      <p className="text-muted-foreground mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-foreground">{p.name}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function OptimizePage() {
  const totalCost = deptCostData.reduce((s, d) => s + d.cost, 0);
  const avgLatency = (perfs.reduce((s, p) => s + p.latency, 0) / perfs.length).toFixed(0);
  const avgAccuracy = (perfs.reduce((s, p) => s + +p.accuracy, 0) / perfs.length).toFixed(1);
  const totalSavings = recs.reduce((s, r) => s + r.savings, 0);

  return (
    <AppPage title="Optimize Center" subtitle="Cost, performance, and resource optimization across all AI systems">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {[
          ["Monthly Cost", `$${(totalCost / 1000).toFixed(0)}K`, "text-foreground"],
          ["Avg Latency", `${avgLatency}ms`, "text-neon-purple"],
          ["Avg Accuracy", `${avgAccuracy}%`, "text-emerald-500"],
          ["Total Tokens", "142.3M", "text-electric"],
          ["GPU Utilization", "64%", "text-amber-400"],
          ["Potential Savings", `$${(totalSavings / 1000).toFixed(0)}K`, "text-emerald-500"],
        ].map(([label, value, color]) => (
          <Card key={label as string}><CardContent className="p-4">
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
          </CardContent></Card>
        ))}
      </div>

      {/* Cost Trend + Dept Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Cost Trend (12 Months)</CardTitle></CardHeader>
          <CardContent>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs><linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00d4ff" stopOpacity={0.1} /></linearGradient></defs>
                  <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v/1000}K`} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="cost" stroke="#00d4ff" fill="url(#costGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Cost by Department</CardTitle></CardHeader>
          <CardContent>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptCostData}>
                  <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="dept" tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v/1000}K`} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="cost" radius={[4, 4, 0, 0]} barSize={24} fill="#00d4ff" fillOpacity={0.5} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Table */}
      <Card className="mb-6">
        <CardHeader><CardTitle>Model Performance Overview</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                  {["Asset", "Latency", "Accuracy", "Score"].map(h => <th key={h} className="text-left py-2 pr-4 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {perfs.map((p, i) => (
                  <tr key={i} className="border-b border-border/30 hover:bg-accent/20 transition-colors">
                    <td className="py-2.5 pr-4 text-foreground font-medium">{p.name}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{p.latency}ms</td>
                    <td className="py-2.5 pr-4"><span className={p.accuracy > 90 ? "text-emerald-500" : p.accuracy > 80 ? "text-amber-400" : "text-red-400"}>{p.accuracy}%</span></td>
                    <td className="py-2.5 pr-4">
                      <Badge variant={p.score > 85 ? "success" : p.score > 70 ? "info" : p.score > 55 ? "warning" : "destructive"}>{p.score}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-4">Optimization Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recs.map((rec, i) => {
            const categoryColors: Record<string, string> = {
              cost: "border-electric/20 bg-electric/5",
              performance: "border-neon-purple/20 bg-neon-purple/5",
              latency: "border-neon-purple/20 bg-neon-purple/5",
              accuracy: "border-amber-500/20 bg-amber-500/5",
              quality: "border-amber-500/20 bg-amber-500/5",
            };
            return (
              <Card key={i} className={`border-l-2 ${categoryColors[rec.category] || "border-border/20"} hover:-translate-y-1 transition-all`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={rec.category === "cost" ? "info" : rec.category === "performance" || rec.category === "latency" ? "purple" : "warning"}>{rec.category}</Badge>
                  </div>
                  <h4 className="text-sm font-medium text-foreground mb-1">{rec.title}</h4>
                  <p className="text-xs text-muted-foreground mb-3">{rec.desc}</p>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Badge variant={rec.effort === "low" ? "success" : rec.effort === "medium" ? "warning" : "destructive"}>{rec.effort}</Badge>
                      <Badge variant={rec.impact === "high" ? "info" : "purple"}>{rec.impact}</Badge>
                    </div>
                    <span className="text-emerald-500 font-medium">+${rec.savings.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppPage>
  );
}
