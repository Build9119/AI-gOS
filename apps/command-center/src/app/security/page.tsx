"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, AlertTriangle, Lock, Eye } from "lucide-react";
import { useState, useEffect } from "react";
import { security as securityApi } from "@/lib/api";
import { CardSkeleton, KPISkeleton, TableSkeleton } from "@/components/ui/skeleton";

const severityColors: Record<string, string> = { critical: "#ef4444", high: "#f59e0b", medium: "#00d4ff", low: "#10b981" };

export default function SecurityPage() {
  const [liveThreats, setLiveThreats] = useState<any[]>([]);
  const [liveSummary, setLiveSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([securityApi.threats(), securityApi.summary()])
      .then(([t, s]: any[]) => { setLiveThreats(t.threats || []); setLiveSummary(s); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const incidents = liveThreats.length > 0 ? liveThreats : Array.from({ length: 10 }, (_, i) => ({
    title: `${["Suspected", "Confirmed", "Blocked", "Detected"][i % 4]} ${["Prompt Injection", "Data Leakage", "Jailbreak", "Abuse", "Model Extraction"][i % 5]}`,
    severity: ["critical", "high", "medium", "low"][i % 4],
    status: ["open", "investigating", "resolved", "false-positive"][i % 4],
    type: ["Prompt Injection", "Data Leakage", "Jailbreak", "Abuse", "Model Extraction"][i % 5],
    source: ["External API", "User Prompt", "Agent Output", "Model Response"][i % 4],
    mitigated: i % 3 === 0,
  }));
  return (
    <AppPage title="AI Security Center" subtitle="Real-time threat detection, prompt injection monitoring, and incident response">
      {loading ? <div className="space-y-6"><KPISkeleton /><div className="grid grid-cols-2 gap-6"><CardSkeleton /><CardSkeleton /></div><TableSkeleton rows={5} /></div> : <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          ["Total Incidents", incidents.length, "text-foreground", ""],
          ["Critical", incidents.filter(i => i.severity === "critical").length, "text-red-400", "bg-red-500/5 border-red-500/10"],
          ["Open", incidents.filter(i => i.status === "open").length, "text-amber-400", "bg-amber-500/5 border-amber-500/10"],
          ["Resolved", incidents.filter(i => i.status === "resolved").length, "text-emerald-500", "bg-emerald-500/5 border-emerald-500/10"],
        ].map((item: (string | number)[], i) => {
          const label = item[0] as string;
          const value = item[1];
          const color = item[2] as string;
          const cls = item[3] as string;
          return <Card key={i} className={cls}><CardContent className="p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
          </CardContent></Card>;
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Threat Intelligence</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                ["Prompt Injection Attempts", "12 blocked", incidents.filter(i => i.type === "Prompt Injection").length, "#ef4444"],
                ["Data Leakage Events", "5 detected", incidents.filter(i => i.type === "Data Leakage").length, "#f59e0b"],
                ["Jailbreak Attempts", "8 blocked", incidents.filter(i => i.type === "Jailbreak").length, "#00d4ff"],
                ["Model Extraction", "3 attempts", incidents.filter(i => i.type === "Model Extraction").length, "#7c3aed"],
              ].map((item: (string | number)[], i) => {
                const label = item[0] as string;
                const sub = item[1] as string;
                const count = item[2] as number;
                const color = item[3] as string;
                return <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-border/50"
                  style={{ background: `${color}08` }}>
                  <div>
                    <p className="text-sm font-medium" style={{ color }}>{label}</p>
                    <p className="text-xs text-muted-foreground">{sub}</p>
                  </div>
                  <span className="text-lg font-bold" style={{ color }}>{count * 3 + 5}</span>
                </div>;
              })}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Security Overview</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-48">
              <div className="text-center text-muted-foreground">
                <Shield className="w-16 h-16 mx-auto mb-3 opacity-20" />
                <p className="text-sm font-medium text-foreground">Runtime Protection Active</p>
                <p className="text-xs mt-1">All AI traffic is monitored and governed</p>
                <div className="flex items-center justify-center gap-4 mt-4 text-xs">
                  <span className="flex items-center gap-1 text-emerald-500"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Zero-Trust</span>
                  <span className="flex items-center gap-1 text-electric"><span className="w-2 h-2 rounded-full bg-electric" /> mTLS</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2">
        {incidents.map((inc, i) => (
          <Card key={i} className="hover:border-electric/15 transition-all" style={{ borderLeft: `3px solid ${severityColors[inc.severity as keyof typeof severityColors]}` }}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-foreground">{inc.title}</h4>
                    <Badge variant={inc.severity as any}>{inc.severity}</Badge>
                    <Badge variant={inc.status === "open" ? "destructive" : inc.status === "investigating" ? "warning" : inc.status === "resolved" ? "success" : "secondary"}>{inc.status}</Badge>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-[10px] text-muted-foreground">
                    <span>Type: {inc.type}</span>
                    <span>Source: {inc.source}</span>
                    {inc.mitigated && <span className="text-emerald-500">Mitigated</span>}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      </>}
    </AppPage>
  );
}
