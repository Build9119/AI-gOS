"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, TrendingDown, Wallet, BarChart3, PiggyBank, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { inventory } from "@/lib/api";
import { CardSkeleton, KPISkeleton, TableSkeleton } from "@/components/ui/skeleton";

const deptSpend = [
  { dept: "Engineering", budget: 50000, actual: 42500, forecast: 51000, savings: 7500, trend: "up" },
  { dept: "Marketing", budget: 25000, actual: 18200, forecast: 27000, savings: 6800, trend: "down" },
  { dept: "Finance", budget: 35000, actual: 31500, forecast: 38000, savings: 3500, trend: "up" },
  { dept: "HR", budget: 12000, actual: 8900, forecast: 11000, savings: 3100, trend: "stable" },
  { dept: "Operations", budget: 30000, actual: 22300, forecast: 29000, savings: 7700, trend: "stable" },
  { dept: "Legal", budget: 15000, actual: 12100, forecast: 16000, savings: 2900, trend: "up" },
  { dept: "Product", budget: 35000, actual: 28700, forecast: 34000, savings: 6300, trend: "down" },
];

const savingsOpportunities = [
  { name: "GPU Rightsizing", potential: "$12,500/mo", effort: "Medium", description: "Right-size GPU allocations based on utilization data" },
  { name: "Model Distillation", potential: "$8,200/mo", effort: "High", description: "Replace full-size models with distilled variants" },
  { name: "Prompt Optimization", potential: "$5,400/mo", effort: "Low", description: "Optimize prompt length to reduce token costs" },
  { name: "Cache Strategy", potential: "$4,100/mo", effort: "Low", description: "Implement semantic caching for repeated queries" },
  { name: "Idle Resource Cleanup", potential: "$3,800/mo", effort: "Low", description: "Identify and terminate unused deployments" },
];

const costTrend = [
  { month: "Jan", cost: 142000 }, { month: "Feb", cost: 148000 }, { month: "Mar", cost: 153000 },
  { month: "Apr", cost: 158000 }, { month: "May", cost: 161000 }, { month: "Jun", cost: 165000 },
  { month: "Jul", cost: 164000 }, { month: "Aug", cost: 168000 }, { month: "Sep", cost: 172000 },
  { month: "Oct", cost: 175000 }, { month: "Nov", cost: 178000 }, { month: "Dec", cost: 182000 },
];

export default function CostPage() {
  const [liveSpend, setLiveSpend] = useState<number | null>(null);
  useEffect(() => { inventory.stats().then(s => setLiveSpend(s.total_monthly_spend)).catch(() => {}); }, []);

  const totalSpend = deptSpend.reduce((s, d) => s + d.actual, 0);
  const totalBudget = deptSpend.reduce((s, d) => s + d.budget, 0);
  const totalSavings = deptSpend.reduce((s, d) => s + d.savings, 0);
  const budgetUtilization = ((totalSpend / totalBudget) * 100).toFixed(0);
  const totalPotential = savingsOpportunities.reduce((s, o) => s + parseInt(o.potential.replace(/[$,]/g, "")), 0);

  const maxCost = Math.max(...costTrend.map((c) => c.cost));

  return (
    <AppPage title="Cost Management" subtitle="AI spend tracking, budget management, and cost optimization">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center"><DollarSign className="w-5 h-5 text-red-400" /></div>
          <div><p className="text-xs text-muted-foreground">Monthly Spend</p><p className="text-xl font-bold text-foreground">${(liveSpend ? (liveSpend / 1000).toFixed(0) : (totalSpend / 1000).toFixed(0))}K</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><Wallet className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Budget Utilization</p><p className="text-xl font-bold text-electric">{budgetUtilization}%</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><PiggyBank className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Savings Realized</p><p className="text-xl font-bold text-emerald-500">${(totalSavings / 1000).toFixed(0)}K</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><BarChart3 className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Monthly Trend</p><p className="text-xl font-bold text-amber-400">+4.2%</p></div>
        </CardContent></Card>
      </div>

      {/* Cost Trend Chart + Department Spend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Cost Trend (12 Months)</CardTitle></CardHeader>
          <CardContent>
            <div className="h-48">
              <div className="flex items-end gap-2 h-full">
                {costTrend.map((m) => {
                  const height = (m.cost / maxCost) * 100;
                  const isOver = m.cost > 170000;
                  return (
                    <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[9px] text-muted-foreground">${(m.cost / 1000).toFixed(0)}K</span>
                      <div className="w-full rounded-t-md" style={{
                        height: `${height}%`,
                        background: isOver ? "linear-gradient(180deg, #ef4444, #ef4444cc)" : "linear-gradient(180deg, #00d4ff, #00d4ff88)",
                        minHeight: "8px",
                      }} />
                      <span className="text-[9px] text-muted-foreground">{m.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Department Spend</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {deptSpend.sort((a, b) => b.actual - a.actual).map((d) => (
                <div key={d.dept} className="flex items-center gap-2">
                  <span className="w-16 text-[10px] text-foreground font-medium flex-shrink-0">{d.dept}</span>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-electric to-neon-purple" style={{ width: `${(d.actual / d.budget) * 100}%` }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground w-16 text-right">${(d.actual / 1000).toFixed(1)}K</span>
                  {d.trend === "up" ? <TrendingUp className="w-3 h-3 text-red-400" /> :
                   d.trend === "down" ? <TrendingDown className="w-3 h-3 text-emerald-500" /> :
                   <span className="w-3 h-3" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Savings Opportunities */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Savings Opportunities</CardTitle>
            <Badge variant="info" className="gap-1"><PiggyBank className="w-3 h-3" /> ${(totalPotential / 1000).toFixed(0)}K/mo potential</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savingsOpportunities.map((s, i) => (
              <div key={i} className="p-4 rounded-xl bg-accent/30 border border-border/50 hover:border-electric/20 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">{s.name}</h4>
                  <span className="text-emerald-500 font-bold text-sm">{s.potential}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{s.description}</p>
                <Badge variant={s.effort === "Low" ? "success" : s.effort === "Medium" ? "warning" : "destructive"}>{s.effort} effort</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
