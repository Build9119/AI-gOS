"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { useState, useEffect } from "react";
import { policy, inventory } from "@/lib/api";

const risks = Array.from({ length: 12 }, (_, i) => ({
  title: `${["Critical", "Elevated", "Potential", "Detected"][i % 4]} ${["Bias", "Security", "Privacy", "Compliance", "Operational"][i % 5]} Risk`,
  severity: ["critical", "high", "medium", "low"][i % 4],
  status: ["open", "investigating", "mitigated", "closed"][i % 4],
  type: ["Bias", "Security", "Privacy", "Compliance", "Operational"][i % 5],
  score: +(20 + Math.random() * 70).toFixed(0),
  dept: ["Engineering", "Marketing", "Finance", "HR", "Operations", "Legal"][i % 6],
}));

const severityColors = { critical: "#ef4444", high: "#f59e0b", medium: "#00d4ff", low: "#10b981" };
const statusColors = { open: "destructive" as const, investigating: "warning" as const, mitigated: "success" as const, closed: "secondary" as const };

const riskTypeData = [
  { name: "Bias", value: 5 }, { name: "Security", value: 8 }, { name: "Privacy", value: 4 },
  { name: "Compliance", value: 7 }, { name: "Operational", value: 3 }, { name: "Reputational", value: 2 },
];
const COLORS = ["#ef4444", "#f59e0b", "#00d4ff", "#7c3aed", "#10b981", "#ec4899"];

export default function RisksPage() {
  return (
    <AppPage title="Risk Center" subtitle="Immersive risk visualization and live anomaly detection">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {[
          ["Total Risks", risks.length, "text-foreground"],
          ["Critical", risks.filter(r => r.severity === "critical").length, "text-red-400"],
          ["High", risks.filter(r => r.severity === "high").length, "text-amber-400"],
          ["Open", risks.filter(r => r.status === "open").length, "text-amber-500"],
          ["Mitigated", risks.filter(r => r.status === "mitigated").length, "text-emerald-500"],
        ].map(([label, value, color]) => (
          <Card key={label as string}><CardContent className="p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
          </CardContent></Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Risk Matrix</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-1.5 max-w-md mx-auto">
              {["critical", "high", "medium", "low"].map(s =>
                ["Bias", "Security", "Privacy", "Compliance", "Operational"].map((t, j) => {
                  const count = risks.filter(r => r.severity === s && r.type === t).length;
                  const bg = count > 2 ? "rgba(239,68,68," + (0.2 + count * 0.15) + ")" :
                    count > 0 ? "rgba(245,158,11," + (0.15 + count * 0.15) + ")" :
                    "rgba(255,255,255,0.03)";
                  return (
                    <div key={s + t} className="aspect-square rounded-md flex items-center justify-center text-[9px] font-medium"
                      style={{ background: bg, border: "1px solid rgba(255,255,255,0.05)", color: count > 0 ? "white" : "rgba(255,255,255,0.2)" }}>
                      {count || ""}
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Risk Distribution</CardTitle></CardHeader>
          <CardContent>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {riskTypeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2">
        {risks.map((r, i) => (
          <Card key={i} className="hover:border-electric/15 transition-all" style={{ borderLeft: `3px solid ${severityColors[r.severity as keyof typeof severityColors]}` }}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-foreground">{r.title}</h4>
                    <Badge variant={r.severity as any}>{r.severity}</Badge>
                    <Badge variant={statusColors[r.status as keyof typeof statusColors]}>{r.status}</Badge>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-[10px] text-muted-foreground">
                    <span>Type: {r.type}</span>
                    <span>Dept: {r.dept}</span>
                    <span>Score: {r.score}/100</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <div className={`text-lg font-bold ${r.score > 60 ? "text-red-400" : r.score > 40 ? "text-amber-400" : "text-emerald-500"}`}>
                    {r.score}
                  </div>
                  <div className="text-[10px] text-muted-foreground">risk score</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AppPage>
  );
}
