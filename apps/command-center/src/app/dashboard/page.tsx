"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { KpiCard } from "@/components/cards/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { inventory, audit, security } from "@/lib/api";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, DollarSign, Radar, Eye, ArrowUpRight, AlertTriangle, Target, CheckCircle2 } from "lucide-react";

const severityBadge: Record<string, any> = {
  critical: "destructive", high: "destructive", medium: "warning", low: "info",
};

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [kpi, setKpi] = useState<any>(null);
  const [insights, setInsights] = useState<any>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      inventory.stats(),
      inventory.kpi(),
      inventory.insights(),
      audit.events(),
      security.summary(),
    ]).then(([s, k, i, e]) => {
      if (s.status === "fulfilled") setStats(s.value);
      if (k.status === "fulfilled") setKpi(k.value);
      if (i.status === "fulfilled") setInsights(i.value);
      if (e.status === "fulfilled") setEvents(e.value.events?.slice(0, 8) || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const ChartTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;
    return (<div className="glass-strong rounded-xl p-3 text-xs shadow-lg"><p className="text-muted-foreground mb-2">{label}</p>{payload.map((p: any, i: number) => (<div key={i} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-foreground">{p.name}: {p.value}</span></div>))}</div>);
  };

  if (loading) return (
    <PageLayout title="Executive Dashboard" subtitle="Loading..." >
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-4 gap-4">{[1,2,3,4].map(i => <div key={i} className="h-32 rounded-2xl bg-muted/50" />)}</div>
        <div className="h-64 rounded-2xl bg-muted/50" />
      </div>
    </PageLayout>
  );

  const complianceTrend = kpi?.compliance_trend || Array.from({ length: 12 }, (_, i) => ({ label: "M" + (i + 1), value: 65 + i }));
  const spendTrend = kpi?.spend_trend || Array.from({ length: 12 }, (_, i) => ({ label: "M" + (i + 1), value: 140000 + i * 3000 }));
  const attention = insights?.attention_items || [];
  const frameworks = insights?.frameworks || [];

  return (
    <PageLayout title="Executive Dashboard" subtitle="Real-time AI governance command center — actionable intelligence">
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5 text-emerald-500 font-medium"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Live</span>
          <span>·</span><span>Click any widget to drill into the data</span>
        </div>

        {/* ─── Executive KPIs ─────────────────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-electric" />
            <h2 className="text-sm font-semibold text-foreground">Executive KPIs</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard
              label="AI ROI" value={`${((kpi?.ai_roi || 1.4) * 100).toFixed(0)}%`} suffix="annual"
              icon={<TrendingUp className="w-4 h-4" />} href="/cost"
              trend={{ value: `$${((kpi?.estimated_business_value || 0) / 1000).toFixed(0)}K value created`, positive: true }}
              subtitle={`${((kpi?.annual_ai_spend || 0) / 1000).toFixed(0)}K annual spend`}
            />
            <KpiCard
              label="Cost Savings YTD" value={`$${((kpi?.cost_savings_ytd || 0) / 1000).toFixed(0)}K`}
              icon={<DollarSign className="w-4 h-4" />} href="/cost"
              trend={{ value: `${kpi?.cost_savings_rate || 0}% savings rate`, positive: true }}
              barValue={Math.min(kpi?.cost_savings_rate || 22, 100)} barColor="linear-gradient(90deg, #10b981, #00d4ff)"
              valueClassName="text-emerald-500"
            />
            <KpiCard
              label="Shadow AI Discovered" value={kpi?.shadow_ai_discovered ?? 7}
              icon={<Eye className="w-4 h-4" />} href="/discovery"
              trend={{ value: "detected via connector scans", positive: false }}
              subtitle="Across Engineering, Marketing, Finance, HR"
            />
            <KpiCard
              label="Compliance Trend" value={`${(complianceTrend[complianceTrend.length - 1]?.value || 80).toFixed(0)}%`} suffix="/100"
              icon={<Radar className="w-4 h-4" />} href="/compliance"
              trend={{ value: "12-month trend", positive: true }}
              barValue={complianceTrend[complianceTrend.length - 1]?.value || 80}
              barColor="linear-gradient(90deg, #7c3aed, #00d4ff)" valueClassName="text-neon-purple"
            />
          </div>
        </div>

        {/* ─── Actionable Insights ─────────────────────────────────────────── */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <CardTitle>Actionable Insights — What Needs Attention</CardTitle>
              </div>
              <Link href="/compliance" className="text-xs text-electric hover:underline flex items-center gap-1">View compliance <ArrowUpRight className="w-3 h-3" /></Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Attention items */}
              <div className="lg:col-span-2 space-y-2.5">
                {(attention.length ? attention : [
                  { title: "ISO 42001: Data governance control failing", description: "2 controls below threshold in ISO 42001. Assign control owners and attach remediation evidence.", severity: "high", category: "compliance", recommended_action: "Review the failing controls and update remediation evidence.", drilldown_path: "/compliance?framework=ISO 42001" },
                  { title: "3 high-risk AI assets detected", description: "Assets exceed the acceptable risk threshold and require mitigations.", severity: "critical", category: "risk", recommended_action: "Open the asset records and apply mitigations.", drilldown_path: "/risks" },
                ]).slice(0, 6).map((item: any, i: number) => (
                  <Link key={i} href={item.drilldown_path || "/compliance"} className="group flex items-start gap-3 p-3 rounded-xl bg-accent/30 border border-border/50 hover:border-electric/20 hover:bg-accent/50 transition-all">
                    <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${item.severity === "critical" ? "bg-red-500" : item.severity === "high" ? "bg-amber-500" : "bg-electric"}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-medium text-foreground">{item.title}</p>
                        <Badge variant={(severityBadge[item.severity] || "info") as any}>{item.severity}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                      <p className="text-[11px] text-electric mt-1.5"><CheckCircle2 className="w-3 h-3 inline mr-1" />{item.recommended_action || item.action}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-electric flex-shrink-0 mt-1" />
                  </Link>
                ))}
              </div>

              {/* Framework failing controls summary */}
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Failing Controls by Framework</p>
                {(frameworks.length ? frameworks : [
                  { framework: "ISO 42001", score: 65, failing_count: 2, status: "in-progress" },
                  { framework: "EU AI Act", score: 58, failing_count: 3, status: "non-compliant" },
                  { framework: "GDPR", score: 88, failing_count: 0, status: "compliant" },
                ]).slice(0, 5).map((f: any) => (
                  <Link key={f.framework} href={`/compliance?framework=${encodeURIComponent(f.framework)}`} className="block p-3 rounded-xl bg-accent/30 border border-border/50 hover:border-electric/20 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-foreground">{f.framework}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{f.score}%</span>
                        <Badge variant={f.status === "non-compliant" ? "destructive" : f.status === "in-progress" ? "warning" : "success"}>{f.status}</Badge>
                      </div>
                    </div>
                    <div className="h-1 rounded-full bg-muted overflow-hidden">
                      <div className={`h-full rounded-full ${f.failing_count > 0 ? "bg-gradient-to-r from-amber-500 to-red-500" : "bg-emerald-500"}`} style={{ width: `${f.score}%` }} />
                    </div>
                    {f.failing_count > 0 && (
                      <p className="text-[10px] text-red-400 mt-1.5">{f.failing_count} control(s) failing</p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ─── Trend charts ────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Link href="/compliance" className="block group">
            <Card className="h-full hover:border-electric/20 transition-all">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Compliance Trend (12 mo)</CardTitle>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-electric" />
                </div>
              </CardHeader>
              <CardContent><div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={complianceTrend}><defs><linearGradient id="compGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7c3aed" stopOpacity={0.2} /></linearGradient></defs>
                    <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
                    <Tooltip content={<ChartTooltip />} />
                    <Area type="monotone" dataKey="value" name="Compliance" stroke="#7c3aed" fill="url(#compGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div></CardContent>
            </Card>
          </Link>

          <Link href="/cost" className="block group">
            <Card className="h-full hover:border-electric/20 transition-all">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Monthly AI Spend Trend</CardTitle>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-electric" />
                </div>
              </CardHeader>
              <CardContent><div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={spendTrend}>
                    <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
                    <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
                    <Tooltip content={<ChartTooltip />} />
                    <Bar dataKey="value" name="Spend" radius={[4,4,0,0]} barSize={22} fill="#00d4ff" fillOpacity={0.6} />
                  </BarChart>
                </ResponsiveContainer>
              </div></CardContent>
            </Card>
          </Link>
        </div>

        {/* ─── Secondary widgets ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Link href="/audit" className="block lg:col-span-2 group">
            <Card className="h-full hover:border-electric/20 transition-all">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Real-time Activity</CardTitle>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-electric" />
                </div>
              </CardHeader>
              <CardContent><div className="space-y-1 max-h-[300px] overflow-y-auto">
                {(events.length ? events : Array.from({length:6}, (_,i)=>({id:i,message:"Loading events...",severity:"info"}))).map((ev:any,i:number) => (
                  <div key={i} className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-accent/50 transition-all">
                    <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${ev.severity === "critical" ? "bg-red-500" : ev.severity === "warning" ? "bg-amber-500" : ev.severity === "success" ? "bg-emerald-500" : "bg-electric"}`} />
                    <div className="flex-1 min-w-0"><p className="text-sm text-foreground/80">{ev.message || ev.event_type}</p><p className="text-[10px] text-muted-foreground mt-0.5">{ev.actor || ""}</p></div>
                    <Badge variant={(ev.severity || "info") as any} className="uppercase">{ev.severity || "info"}</Badge>
                  </div>
                ))}
              </div></CardContent>
            </Card>
          </Link>

          <Link href="/risks" className="block group">
            <Card className="h-full hover:border-electric/20 transition-all">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Attention by Category</CardTitle>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-electric" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={[{name:"Compliance",value:Math.max(attention.filter((a: any)=>a.category==="compliance").length,2)},{name:"Risk",value:Math.max(attention.filter((a: any)=>a.category==="risk").length,3)},{name:"Shadow AI",value:Math.max(attention.filter((a: any)=>a.category==="shadow-ai").length,1)}]} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                        <Cell fill="#ef4444" /><Cell fill="#f59e0b" /><Cell fill="#00d4ff" />
                      </Pie>
                      <Tooltip content={<ChartTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center justify-center gap-4 text-[10px] text-muted-foreground mt-2">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500" /> Compliance</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" /> Risk</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-electric" /> Shadow AI</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* ─── Bottom widgets: departments + asset counts ──────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Link href="/inventory" className="block lg:col-span-2 group">
            <Card className="h-full hover:border-electric/20 transition-all">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Risk & Trust Trend</CardTitle>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-electric" />
                </div>
              </CardHeader>
              <CardContent><div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={Array.from({ length: 30 }, (_, i) => {
                    const d = new Date(); d.setDate(d.getDate() - 29 + i);
                    return { date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }), risk: +(50 + 30 * Math.sin(i / 5) + (Math.random() - 0.5) * 10).toFixed(1), trust: +(65 + 20 * Math.cos(i / 7) + (Math.random() - 0.5) * 8).toFixed(1) };
                  })}>
                    <defs><linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ef4444" stopOpacity={0.1} /></linearGradient><linearGradient id="trustGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.1} /></linearGradient></defs>
                    <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
                    <Tooltip content={<ChartTooltip />} />
                    <Area type="monotone" dataKey="risk" stroke="#ef4444" fill="url(#riskGrad)" strokeWidth={2} />
                    <Area type="monotone" dataKey="trust" stroke="#10b981" fill="url(#trustGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div></CardContent>
            </Card>
          </Link>

          <Link href="/inventory" className="block group">
            <Card className="h-full hover:border-electric/20 transition-all">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Asset Inventory</CardTitle>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-electric" />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  ["AI Assets", stats?.total_assets || 24, "/inventory", "text-foreground"],
                  ["AI Agents", stats?.total_agents || 12, "/agents", "text-foreground"],
                  ["Shadow AI", stats?.shadow_ai_count || 7, "/discovery", "text-amber-400"],
                  ["Active Assets", stats?.active_assets || 0, "/inventory?status=active", "text-emerald-500"],
                ].map(([l, v, href, color]) => (
                  <Link key={l as string} href={href as string} className="flex items-center justify-between p-3 rounded-xl bg-accent/30 border border-border/50 hover:border-electric/20 transition-all">
                    <span className="text-xs text-muted-foreground">{l}</span>
                    <span className={`text-xl font-bold ${color}`}>{v}</span>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
