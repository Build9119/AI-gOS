"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { inventory } from "@/lib/api";
import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";

const fallbackFrameworks = [
  { framework: "GDPR", score: 88, failing_count: 0, at_risk_count: 0, status: "compliant", controls: [] },
  { framework: "SOC 2", score: 76, failing_count: 1, at_risk_count: 2, status: "in-progress", controls: [] },
  { framework: "HIPAA", score: 92, failing_count: 0, at_risk_count: 0, status: "compliant", controls: [] },
  { framework: "ISO 42001", score: 65, failing_count: 2, at_risk_count: 1, status: "in-progress", controls: [] },
  { framework: "NIST AI RMF", score: 81, failing_count: 0, at_risk_count: 1, status: "compliant", controls: [] },
  { framework: "EU AI Act", score: 58, failing_count: 3, at_risk_count: 1, status: "non-compliant", controls: [] },
  { framework: "CCPA", score: 95, failing_count: 0, at_risk_count: 0, status: "compliant", controls: [] },
];

function ProgressRing({ score, size = 64 }: { score: number; size?: number }) {
  const r = size * 0.4;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - score / 100);
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#00d4ff" : score >= 40 ? "#f59e0b" : "#ef4444";
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="flex-shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="hsl(var(--muted))" strokeWidth={4} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round"
        strokeDasharray={circumference} strokeDashoffset={offset} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x={size / 2} y={size / 2} textAnchor="middle" dominantBaseline="central" fill="currentColor"
        className="text-sm font-bold">{score}%</text>
    </svg>
  );
}

export default function CompliancePage() {
  return (
    <Suspense fallback={null}>
      <ComplianceContent />
    </Suspense>
  );
}

function ComplianceContent() {
  const searchParams = useSearchParams();
  const frameworkParam = searchParams?.get("framework") || "";
  const [frameworks, setFrameworks] = useState<any[]>([]);
  const [expanded, setExpanded] = useState<string>(frameworkParam);

  useEffect(() => {
    inventory.insights().then(r => {
      if (r?.frameworks?.length) setFrameworks(r.frameworks);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (frameworkParam) setExpanded(frameworkParam);
  }, [frameworkParam]);

  const list = frameworks.length ? frameworks : fallbackFrameworks;
  const overall = (list.reduce((s, f) => s + f.score, 0) / Math.max(list.length, 1)).toFixed(1);
  const compliant = list.filter(f => f.status === "compliant").length;
  const failingTotal = list.reduce((s, f) => s + (f.failing_count || 0), 0);

  return (
    <AppPage title="Compliance Center" subtitle="Multi-framework compliance tracking with actionable control-level detail">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Frameworks</p><p className="text-2xl font-bold text-foreground mt-1">{list.length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Compliant</p><p className="text-2xl font-bold text-emerald-500 mt-1">{compliant}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Overall Score</p><p className="text-2xl font-bold text-neon-purple mt-1">{overall}%</p></CardContent></Card>
        <Card><CardContent className="p-4">
          <p className="text-xs text-muted-foreground">Failing Controls</p>
          <p className="text-2xl font-bold text-red-400 mt-1">{failingTotal}</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">require attention</p>
        </CardContent></Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((fw: any, i: number) => (
          <Card key={fw.framework} className="hover:border-electric/15 transition-all hover:-translate-y-1">
            <CardContent className="p-5">
              <button className="w-full text-left" onClick={() => setExpanded(expanded === fw.framework ? "" : fw.framework)}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1 min-w-0 mr-4">
                    <h3 className="text-sm font-semibold text-foreground">{fw.framework}</h3>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {fw.failing_count || 0} failing · {fw.at_risk_count || 0} at-risk
                    </p>
                  </div>
                  <ProgressRing score={fw.score} />
                </div>
              </button>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full transition-all duration-1000" style={{
                  width: `${fw.score}%`,
                  background: fw.score >= 80 ? "#10b981" : fw.score >= 60 ? "linear-gradient(90deg, #00d4ff, #7c3aed)" : fw.score >= 40 ? "#f59e0b" : "#ef4444"
                }} />
              </div>
              <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-3 mt-3 border-t border-border/50">
                <Badge variant={fw.status === "compliant" ? "success" : fw.status === "non-compliant" ? "destructive" : "warning"}>{fw.status}</Badge>
                <span>Next audit: 2026-08-{10 + i}</span>
              </div>

              {/* Failing controls drill-down */}
              {expanded === fw.framework && (fw.controls?.length ? (
                <div className="mt-4 space-y-2 border-t border-border/50 pt-3">
                  {fw.controls.filter((c: any) => c.status !== "passing").length === 0 && (
                    <p className="text-xs text-emerald-500 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> All controls passing</p>
                  )}
                  {fw.controls.filter((c: any) => c.status !== "passing").map((c: any) => (
                    <div key={c.id} className="p-3 rounded-xl bg-accent/30 border border-border/50">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {c.status === "failing"
                            ? <ShieldAlert className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                            : <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />}
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-foreground truncate">{c.name}</p>
                            <p className="text-[10px] text-muted-foreground">{c.id}</p>
                          </div>
                        </div>
                        <Badge variant={c.status === "failing" ? "destructive" : "warning"}>{c.status} · {c.score}%</Badge>
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-2">{c.description}</p>
                      {c.affected_assets?.length > 0 && (
                        <p className="text-[10px] text-red-400/80 mt-1.5">Affected: {c.affected_assets.slice(0, 3).join(", ")}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                fw.controls && fw.controls.length > 0 && (
                  <div className="mt-4 space-y-2 border-t border-border/50 pt-3">
                    {fw.controls.map((c: any) => (
                      <div key={c.id} className="flex items-center justify-between p-2.5 rounded-xl bg-accent/30 border border-border/50">
                        <span className="text-xs text-foreground/80">{c.name}</span>
                        <Badge variant={c.status === "passing" ? "success" : c.status === "failing" ? "destructive" : "warning"}>{c.status}</Badge>
                      </div>
                    ))}
                  </div>
                )
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </AppPage>
  );
}
