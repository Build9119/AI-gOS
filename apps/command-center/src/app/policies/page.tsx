"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield } from "lucide-react";
import { useState, useEffect } from "react";
import { policy as policyApi } from "@/lib/api";
import { CardSkeleton, KPISkeleton, TableSkeleton } from "@/components/ui/skeleton";

const fallbackPolicies = [
  { name: "AI Ethics & Fairness Policy", framework: "ISO 42001", status: "active", severity: "high", assets: 5 },
  { name: "Data Privacy Protection", framework: "GDPR", status: "active", severity: "critical", assets: 8 },
  { name: "Model Security Standards", framework: "NIST AI RMF", status: "active", severity: "high", assets: 6 },
  { name: "Output Guardrails", framework: "EU AI Act", status: "review", severity: "medium", assets: 4 },
  { name: "Access Control Policy", framework: "SOC 2", status: "draft", severity: "low", assets: 3 },
  { name: "Bias Mitigation Framework", framework: "ISO 42001", status: "active", severity: "high", assets: 7 },
];

export default function PoliciesPage() {
  const [livePolicies, setLivePolicies] = useState<any[]>([]);
  useEffect(() => { policyApi.list().then(r => setLivePolicies(r.policies || [])).catch(() => {}); }, []);
  const items = livePolicies.length > 0 ? livePolicies : fallbackPolicies;

  return (
    <AppPage title="Policy Engine" subtitle="Automated governance policy enforcement and compliance validation">
      <div className="space-y-3">
        {items.map((p, i) => (
          <Card key={i} className="hover:border-electric/15 transition-all">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Shield className="w-8 h-8 text-electric/60" />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">{p.framework} · {p.assets} assets affected</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={p.status === "active" ? "success" : p.status === "review" ? "warning" : "secondary"}>{p.status}</Badge>
                  <Badge variant={p.severity === "critical" ? "destructive" : p.severity === "high" ? "warning" : "info"}>{p.severity}</Badge>
                </div>
              </div>
              <div className="rounded-lg bg-accent/30 border border-border/50 p-3">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">Trigger Pipeline</p>
                <div className="flex flex-wrap items-center gap-1 text-[10px]">
                  {["New Asset Detected", "Anomaly Score > 80"].map((t, j) => (
                    <span key={j} className="px-2 py-0.5 rounded bg-electric/10 text-electric border border-electric/20">{t} →</span>
                  ))}
                  <span className="px-2 py-0.5 rounded bg-neon-purple/10 text-neon-purple border border-neon-purple/20">Enforce Policy</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AppPage>
  );
}
