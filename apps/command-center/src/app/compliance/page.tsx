"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { data } from "@/lib/api";

const frameworks = [
  { name: "GDPR", score: 88, passed: 142, total: 160, status: "compliant" },
  { name: "SOC 2", score: 76, passed: 98, total: 130, status: "in-progress" },
  { name: "HIPAA", score: 92, passed: 165, total: 180, status: "compliant" },
  { name: "ISO 42001", score: 65, passed: 72, total: 110, status: "in-progress" },
  { name: "NIST AI RMF", score: 81, passed: 105, total: 130, status: "compliant" },
  { name: "EU AI Act", score: 58, passed: 64, total: 110, status: "non-compliant" },
  { name: "CCPA", score: 95, passed: 85, total: 90, status: "compliant" },
  { name: "PCI DSS", score: 73, passed: 110, total: 150, status: "in-progress" },
  { name: "FedRAMP", score: 70, passed: 140, total: 200, status: "in-progress" },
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
  const [liveData, setLiveData] = useState<any>(null);
  useEffect(() => { data.models().then(r => setLiveData(r)).catch(() => {}); }, []);

  const overall = (frameworks.reduce((s, f) => s + f.score, 0) / frameworks.length).toFixed(1);
  return (
    <AppPage title="Compliance Center" subtitle="Multi-framework compliance tracking with automated audits">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Frameworks</p><p className="text-2xl font-bold text-foreground mt-1">{frameworks.length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Compliant</p><p className="text-2xl font-bold text-emerald-500 mt-1">{frameworks.filter(f => f.status === "compliant").length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Overall Score</p><p className="text-2xl font-bold text-neon-purple mt-1">{overall}%</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Controls Passed</p><p className="text-2xl font-bold text-electric mt-1">{frameworks.reduce((s, f) => s + f.passed, 0)}/{frameworks.reduce((s, f) => s + f.total, 0)}</p></CardContent></Card>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {frameworks.map((fw, i) => (
          <Card key={i} className="hover:border-electric/15 transition-all hover:-translate-y-1">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex-1 min-w-0 mr-4">
                  <h3 className="text-sm font-semibold text-foreground">{fw.name}</h3>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{fw.passed}/{fw.total} controls</p>
                </div>
                <ProgressRing score={fw.score} />
              </div>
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
            </CardContent>
          </Card>
        ))}
      </div>
    </AppPage>
  );
}
