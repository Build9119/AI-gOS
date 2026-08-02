"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Package, Cpu, Bot, Brain, AlertTriangle, CheckCircle, Clock, Filter } from "lucide-react";
import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { inventory as invApi } from "@/lib/api";
import { CardSkeleton, KPISkeleton, TableSkeleton } from "@/components/ui/skeleton";

const fallbackAssets = [
  { id: "AI-001", name: "Atlas-GPT", type: "LLM", dept: "Engineering", status: "active", risk: "medium", version: "2.4.1", lastScan: "2 min ago", owner: "A. Chen", cost: 12000 },
  { id: "AI-002", name: "Titan-Agent-3", type: "Agent", dept: "Operations", status: "active", risk: "low", version: "1.8.0", lastScan: "5 min ago", owner: "G. Liu", cost: 8500 },
  { id: "AI-003", name: "Nova-LLM", type: "LLM", dept: "Marketing", status: "active", risk: "medium", version: "3.0.2", lastScan: "10 min ago", owner: "E. Thompson", cost: 15000 },
  { id: "AI-004", name: "Aurora-BERT", type: "Model", dept: "Finance", status: "active", risk: "low", version: "1.2.5", lastScan: "12 min ago", owner: "F. Williams", cost: 6000 },
  { id: "AI-005", name: "Sentinel-Monitor", type: "Agent", dept: "Security", status: "active", risk: "low", version: "2.0.1", lastScan: "3 min ago", owner: "D. Kim", cost: 9500 },
  { id: "AI-006", name: "Odin-GenAI", type: "LLM", dept: "Product", status: "inactive", risk: "low", version: "1.5.0", lastScan: "1 day ago", owner: "M. Johnson", cost: 4000 },
  { id: "AI-007", name: "Vega-ML", type: "Model", dept: "Engineering", status: "active", risk: "high", version: "0.9.3", lastScan: "8 min ago", owner: "B. Martinez", cost: 18000 },
  { id: "AI-008", name: "Shadow Assistant-1", type: "Agent", dept: "Marketing", status: "shadow", risk: "critical", version: "-", lastScan: "15 min ago", owner: "Unknown", cost: 0 },
  { id: "AI-009", name: "Sage-NLP", type: "Model", dept: "Legal", status: "active", risk: "low", version: "2.2.0", lastScan: "20 min ago", owner: "C. Davis", cost: 3200 },
  { id: "AI-010", name: "Helios-Predictor", type: "Model", dept: "Engineering", status: "active", risk: "medium", version: "1.7.2", lastScan: "6 min ago", owner: "A. Chen", cost: 11000 },
  { id: "AI-011", name: "Shadow Chatbot", type: "Agent", dept: "HR", status: "shadow", risk: "critical", version: "-", lastScan: "25 min ago", owner: "Unknown", cost: 0 },
  { id: "AI-012", name: "Nexus-RAG", type: "Model", dept: "Product", status: "active", risk: "low", version: "1.0.4", lastScan: "7 min ago", owner: "M. Johnson", cost: 7500 },
];

export default function InventoryPage() {
  return (
    <Suspense fallback={null}>
      <InventoryContent />
    </Suspense>
  );
}

function InventoryContent() {
  const [liveAssets, setLiveAssets] = useState<any[]>([]);
  const searchParams = useSearchParams();
  const search = searchParams?.get("search")?.toLowerCase() || "";
  const statusFilter = searchParams?.get("status") || "";
  const deptFilter = searchParams?.get("department") || "";

  useEffect(() => {
    invApi.assets({ search: search || undefined, status: statusFilter || undefined, department: deptFilter || undefined })
      .then(r => setLiveAssets(r.assets || []))
      .catch(() => {});
  }, [search, statusFilter, deptFilter]);

  const mapped = useMemo(() => liveAssets.map((a: any) => ({
    id: a.id,
    name: a.name,
    type: a.type,
    dept: a.department,
    status: a.status,
    risk: (a.risk_score ?? 0) >= 85 ? "critical" : (a.risk_score ?? 0) >= 70 ? "high" : (a.risk_score ?? 0) >= 50 ? "medium" : "low",
    version: a.version,
    lastScan: a.last_active || "-",
    owner: a.owner,
    cost: a.monthly_cost || 0,
  })), [liveAssets]);

  const displayAssets = mapped.length > 0 ? mapped : fallbackAssets;
  const activeAssets = displayAssets.filter((a: any) => a.status === "active").length;
  const shadowAssets = displayAssets.filter((a: any) => a.status === "shadow").length;
  const highRisk = displayAssets.filter((a: any) => a.risk === "high" || a.risk === "critical").length;
  const monthlyCost = displayAssets.reduce((s: number, a: any) => s + a.cost, 0);

  return (
    <AppPage title="AI Inventory" subtitle="Complete inventory of all AI assets across the enterprise">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><Package className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Total Assets</p><p className="text-xl font-bold text-foreground">{displayAssets.length}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><CheckCircle className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Active</p><p className="text-xl font-bold text-emerald-500">{activeAssets}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-red-400" /></div>
          <div><p className="text-xs text-muted-foreground">High / Critical Risk</p><p className="text-xl font-bold text-red-400">{highRisk}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><Clock className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Shadow AI</p><p className="text-xl font-bold text-amber-400">{shadowAssets}</p></div>
        </CardContent></Card>
      </div>

      {/* Asset Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All AI Assets</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1"><Filter className="w-3 h-3" /> Filters</Badge>
              <Badge variant="info" className="gap-1"><Search className="w-3 h-3" /> Search</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                  {["Asset", "Type", "Department", "Status", "Risk", "Version", "Last Scan", "Owner", "Monthly Cost"].map((h) => (
                    <th key={h} className="text-left py-2 pr-3 font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {displayAssets.map((a) => (
                  <tr key={a.id} className="border-b border-border/30 hover:bg-accent/20 transition-colors">
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        {a.type === "LLM" ? <Brain className="w-4 h-4 text-electric" /> :
                         a.type === "Agent" ? <Bot className="w-4 h-4 text-neon-purple" /> :
                         <Cpu className="w-4 h-4 text-emerald-500" />}
                        <span className="text-foreground font-medium whitespace-nowrap">{a.name}</span>
                        <span className="text-[9px] text-muted-foreground">{a.id}</span>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3"><Badge variant={a.type === "LLM" ? "info" : a.type === "Agent" ? "purple" : "success"}>{a.type}</Badge></td>
                    <td className="py-2.5 pr-3 text-muted-foreground">{a.dept}</td>
                    <td className="py-2.5 pr-3">
                      <Badge variant={a.status === "active" ? "success" : a.status === "inactive" ? "secondary" : "destructive"}>{a.status}</Badge>
                    </td>
                    <td className="py-2.5 pr-3">
                      <Badge variant={a.risk === "critical" ? "destructive" : a.risk === "high" ? "destructive" : a.risk === "medium" ? "warning" : "success"}>{a.risk}</Badge>
                    </td>
                    <td className="py-2.5 pr-3 text-muted-foreground">{a.version}</td>
                    <td className="py-2.5 pr-3 text-[10px] text-muted-foreground">{a.lastScan}</td>
                    <td className="py-2.5 pr-3 text-muted-foreground">{a.owner}</td>
                    <td className="py-2.5 pr-3 text-foreground font-medium">${a.cost.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>Showing {displayAssets.length} of {displayAssets.length} assets</span>
            <span className="font-medium text-foreground">Total monthly: ${monthlyCost.toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
