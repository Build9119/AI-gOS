"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, CheckCircle, AlertTriangle, FileText, Activity, Scale, Gavel, BookOpen } from "lucide-react";
import { useState, useEffect } from "react";
import { inventory, policy, audit } from "@/lib/api";

const policies = [
  { id: "POL-001", name: "AI Ethics & Fairness", status: "enforced", assets: 12, version: "2.1", updated: "2 days ago" },
  { id: "POL-002", name: "Data Privacy & Retention", status: "enforced", assets: 8, version: "1.4", updated: "5 days ago" },
  { id: "POL-003", name: "Model Transparency", status: "draft", assets: 0, version: "0.9", updated: "1 week ago" },
  { id: "POL-004", name: "Human Oversight Requirements", status: "enforced", assets: 15, version: "3.0", updated: "3 days ago" },
  { id: "POL-005", name: "Third-Party AI Vendor Policy", status: "review", assets: 5, version: "1.2", updated: "2 weeks ago" },
  { id: "POL-006", name: "Incident Response Protocol", status: "enforced", assets: 20, version: "2.3", updated: "1 day ago" },
];

const frameworks = [
  { name: "EU AI Act", compliance: 58, trend: "up" },
  { name: "GDPR", compliance: 92, trend: "up" },
  { name: "SOC 2", compliance: 76, trend: "stable" },
  { name: "HIPAA", compliance: 88, trend: "up" },
  { name: "ISO 42001", compliance: 65, trend: "down" },
  { name: "NIST AI RMF", compliance: 81, trend: "stable" },
];

const riskAreas = [
  { area: "Data Privacy", score: 72, severity: "medium", issues: 3 },
  { area: "Model Bias", score: 45, severity: "critical", issues: 5 },
  { area: "Shadow AI", score: 38, severity: "critical", issues: 7 },
  { area: "Access Control", score: 85, severity: "low", issues: 1 },
  { area: "Vendor Risk", score: 62, severity: "medium", issues: 4 },
  { area: "Operational Resilience", score: 90, severity: "low", issues: 1 },
];

export default function GovernancePage() {
  const totalPolicies = policies.length;
  const enforcedPolicies = policies.filter((p) => p.status === "enforced").length;
  const avgCompliance = (frameworks.reduce((s, f) => s + f.compliance, 0) / frameworks.length).toFixed(0);
  const totalRisks = riskAreas.reduce((s, r) => s + r.issues, 0);

  return (
    <AppPage title="AI Governance" subtitle="Oversight, policies, and compliance management across the AI estate">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center"><Shield className="w-5 h-5 text-red-400" /></div>
          <div><p className="text-xs text-muted-foreground">Enterprise Risk Score</p><p className="text-xl font-bold text-red-400">64/100</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><CheckCircle className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Compliance Rate</p><p className="text-xl font-bold text-emerald-500">{avgCompliance}%</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><FileText className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Active Policies</p><p className="text-xl font-bold text-foreground">{enforcedPolicies}/{totalPolicies}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Open Risks</p><p className="text-xl font-bold text-amber-400">{totalRisks}</p></div>
        </CardContent></Card>
      </div>

      {/* Framework Compliance + Risk Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Framework Compliance</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {frameworks.map((f) => (
                <div key={f.name} className="flex items-center gap-3">
                  <span className="w-28 text-xs font-medium text-foreground flex-shrink-0">{f.name}</span>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{
                      width: `${f.compliance}%`,
                      background: f.compliance >= 80 ? "#10b981" : f.compliance >= 60 ? "#00d4ff" : f.compliance >= 40 ? "#f59e0b" : "#ef4444",
                    }} />
                  </div>
                  <span className="text-xs font-semibold w-10 text-right" style={{
                    color: f.compliance >= 80 ? "#10b981" : f.compliance >= 60 ? "#00d4ff" : f.compliance >= 40 ? "#f59e0b" : "#ef4444",
                  }}>{f.compliance}%</span>
                  <Badge variant={f.trend === "up" ? "success" : f.trend === "down" ? "destructive" : "secondary"} className="w-14 justify-center">
                    {f.trend === "up" ? "↑" : f.trend === "down" ? "↓" : "→"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Risk Areas</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {riskAreas.map((r) => (
                <div key={r.area} className="p-3 rounded-xl bg-accent/30 border border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Scale className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{r.area}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold" style={{
                      color: r.score >= 80 ? "#10b981" : r.score >= 60 ? "#00d4ff" : r.score >= 40 ? "#f59e0b" : "#ef4444",
                    }}>{r.score}%</span>
                    <Badge variant={r.severity as any}>{r.severity}</Badge>
                    <span className="text-xs text-muted-foreground">{r.issues} issues</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Policy Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Governance Policies</CardTitle>
            <Badge variant="info" className="gap-1"><Gavel className="w-3 h-3" /> {enforcedPolicies} Enforced</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                  {["Policy", "Status", "Assets Covered", "Version", "Updated"].map((h) => (
                    <th key={h} className="text-left py-2 pr-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {policies.map((p) => (
                  <tr key={p.id} className="border-b border-border/30 hover:bg-accent/20 transition-colors">
                    <td className="py-2.5 pr-4">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                        <span className="text-foreground font-medium">{p.name}</span>
                        <span className="text-[10px] text-muted-foreground">{p.id}</span>
                      </div>
                    </td>
                    <td className="py-2.5 pr-4">
                      <Badge variant={p.status === "enforced" ? "success" : p.status === "draft" ? "secondary" : "warning"}>{p.status}</Badge>
                    </td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{p.assets} assets</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">v{p.version}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{p.updated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
