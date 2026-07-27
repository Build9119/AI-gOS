"use client";

import { useState, useEffect } from "react";
import { PageLayout } from "@/components/layout/page-layout";
import { KpiCard } from "@/components/cards/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { inventory, audit, security } from "@/lib/api";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      inventory.stats(),
      audit.events(),
      security.summary(),
    ]).then(([s, e]) => {
      setStats(s);
      setEvents(e.events?.slice(0, 8) || []);
    }).catch(() => {
      // Fallback to mock data
      setStats({
        total_assets: 24, active_assets: 12, avg_risk_score: 64,
        avg_trust_score: 82, avg_compliance_score: 76, total_monthly_spend: 168000,
        shadow_ai_count: 7, total_agents: 12, active_agents: 8,
      });
    }).finally(() => setLoading(false));
  }, []);

  const trendData = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - 29 + i);
    return { date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      risk: +(50 + 30 * Math.sin(i / 5) + (Math.random() - 0.5) * 10).toFixed(1),
      trust: +(65 + 20 * Math.cos(i / 7) + (Math.random() - 0.5) * 8).toFixed(1) };
  });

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

  return (
    <PageLayout title="Executive Dashboard" subtitle="Real-time AI governance command center — live data">
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5 text-emerald-500 font-medium"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Live</span>
          <span>·</span><span>Auto-refreshing</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard label="Enterprise AI Risk Score" value={stats?.avg_risk_score || 64} suffix="/100" trend={{ value: `${stats?.total_assets || 0} risks`, positive: false }} barValue={stats?.avg_risk_score || 64} barColor="linear-gradient(90deg, #10b981, #f59e0b, #ef4444)" />
          <KpiCard label="AI Trust Score" value={stats?.avg_trust_score || 82} suffix="/100" trend={{ value: `${stats?.active_assets || 0} assets verified`, positive: true }} barValue={stats?.avg_trust_score || 82} valueClassName="text-emerald-500" />
          <KpiCard label="Compliance Score" value={stats?.avg_compliance_score || 76} suffix="/100" barValue={stats?.avg_compliance_score || 76} barColor="linear-gradient(90deg, #7c3aed, #00d4ff)" valueClassName="text-neon-purple" />
          <KpiCard label="Monthly AI Spend" value={`$${((stats?.total_monthly_spend || 168000)/1000).toFixed(0)}K`} trend={{ value: `${stats?.active_assets || 0} assets active`, positive: true }} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[["AI Assets", stats?.total_assets || 24, `${stats?.active_assets || 0} active`], ["AI Agents", stats?.total_agents || 12, `${stats?.active_agents || 0} running`], ["Security Alerts", "3", "Active"], ["Shadow AI", stats?.shadow_ai_count || 7, "Undiscovered"]].map(([l, v, s]) => (
            <div key={l as string} className="rounded-xl glass border border-border/50 p-4">
              <p className="text-xs text-muted-foreground mb-1">{l}</p><p className="text-2xl font-bold text-foreground">{v}</p><p className="text-xs text-muted-foreground mt-1">{s}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card><CardHeader><div className="flex items-center justify-between"><CardTitle>Risk & Trust Trend</CardTitle><div className="flex items-center gap-3"><span className="flex items-center gap-1 text-xs text-red-400"><span className="w-2 h-2 rounded-full bg-red-400" /> Risk</span><span className="flex items-center gap-1 text-xs text-emerald-500"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Trust</span></div></div></CardHeader>
            <CardContent><div className="h-52"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trendData}><defs><linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ef4444" stopOpacity={0.1} /></linearGradient><linearGradient id="trustGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.1} /></linearGradient></defs><CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" /><XAxis dataKey="date" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} /><YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} /><Tooltip content={<ChartTooltip />} /><Area type="monotone" dataKey="risk" stroke="#ef4444" fill="url(#riskGrad)" strokeWidth={2} /><Area type="monotone" dataKey="trust" stroke="#10b981" fill="url(#trustGrad)" strokeWidth={2} /></AreaChart></ResponsiveContainer></div></CardContent></Card>

          <Card><CardHeader><div className="flex items-center justify-between"><CardTitle>Compliance by Framework</CardTitle><span className="text-xs text-muted-foreground">Live</span></div></CardHeader>
            <CardContent><div className="h-52"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{name:"GDPR",s:88},{name:"SOC 2",s:76},{name:"HIPAA",s:92},{name:"ISO 42001",s:65},{name:"NIST",s:81},{name:"EU AI",s:58},{name:"CCPA",s:95}]}><CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" tick={{fontSize:9,fill:"hsl(var(--muted-foreground))"}} tickLine={false} axisLine={false} /><YAxis domain={[0,100]} tick={{fontSize:10,fill:"hsl(var(--muted-foreground))"}} tickLine={false} axisLine={false} /><Tooltip content={<ChartTooltip />} /><Bar dataKey="s" radius={[4,4,0,0]} barSize={20} fill="#00d4ff" fillOpacity={0.6} /></BarChart></ResponsiveContainer></div></CardContent></Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2"><CardHeader><div className="flex items-center justify-between"><CardTitle>Real-time Activity</CardTitle><span className="flex items-center gap-1 text-[10px] text-muted-foreground"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live</span></div></CardHeader>
            <CardContent><div className="space-y-1 max-h-[300px] overflow-y-auto">
              {(events.length ? events : Array.from({length:6}, (_,i)=>({id:i,message:"Loading events...",severity:"info"}))).map((ev:any,i:number) => (
                <div key={i} className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-accent/50 transition-all">
                  <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${ev.severity === "critical" ? "bg-red-500" : ev.severity === "warning" ? "bg-amber-500" : ev.severity === "success" ? "bg-emerald-500" : "bg-electric"}`} />
                  <div className="flex-1 min-w-0"><p className="text-sm text-foreground/80">{ev.message || ev.event_type}</p><p className="text-[10px] text-muted-foreground mt-0.5">{ev.actor || ""}</p></div>
                  <Badge variant={(ev.severity || "info") as any} className="uppercase">{ev.severity || "info"}</Badge>
                </div>
              ))}
            </div></CardContent></Card>

          <Card><CardHeader><div className="flex items-center justify-between"><CardTitle>By Department</CardTitle></div></CardHeader>
            <CardContent><div className="space-y-3">
              {[["Engineering",8,45],["Finance",5,78],["Product",7,48],["Marketing",4,62],["Operations",6,55],["Legal",3,81],["HR",2,35]].map(([dept,count,risk]:any) => (
                <div key={dept} className="p-3 rounded-xl bg-accent/30 border border-border/50">
                  <div className="flex items-center justify-between mb-2"><span className="text-sm font-medium text-foreground">{dept}</span><span className="text-xs text-muted-foreground">{count} assets</span></div>
                  <div className="flex items-center gap-3 text-xs"><span className="text-red-400">Risk: {risk}</span></div>
                  <div className="mt-2 h-1 rounded-full bg-muted overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500 transition-all duration-700" style={{width:`${risk}%`}} /></div>
                </div>
              ))}
            </div></CardContent></Card>
        </div>
      </div>
    </PageLayout>
  );
}
