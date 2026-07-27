"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Radio, Database, ScanLine, Globe, Code, Cloud, HardDrive, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { connectors as connectorsApi } from "@/lib/api";
import { CardSkeleton, KPISkeleton, TableSkeleton } from "@/components/ui/skeleton";

const fallbackConnectors = [
  { name: "OpenAI API", provider: "OpenAI", status: "connected", lastScan: "2 min ago", assetsFound: 5 },
  { name: "AWS Bedrock", provider: "AWS", status: "connected", lastScan: "5 min ago", assetsFound: 8 },
  { name: "Azure OpenAI", provider: "Azure", status: "connected", lastScan: "10 min ago", assetsFound: 4 },
  { name: "GitHub Repos", provider: "GitHub", status: "connected", lastScan: "1 hr ago", assetsFound: 12 },
  { name: "Vertex AI", provider: "GCP", status: "connected", lastScan: "15 min ago", assetsFound: 7 },
  { name: "Databricks", provider: "Databricks", status: "connected", lastScan: "15 min ago", assetsFound: 7 },
];

const recentDiscoveries = [
  { id: "DSC-001", name: "Sales Predictor v3", type: "Model", source: "AWS Bedrock", discovered: "2 min ago", risk: "low" },
  { id: "DSC-002", name: "Customer Chatbot", type: "Agent", source: "Azure OpenAI", discovered: "5 min ago", risk: "medium" },
  { id: "DSC-003", name: "Data Classifier", type: "Model", source: "GitHub Repos", discovered: "12 min ago", risk: "low" },
  { id: "DSC-004", name: "Shadow Assistant", type: "Agent", source: "Databricks", discovered: "18 min ago", risk: "high" },
  { id: "DSC-005", name: "Image Generator", type: "Model", source: "OpenAI API", discovered: "24 min ago", risk: "medium" },
  { id: "DSC-006", name: "Fraud Detector", type: "Model", source: "Vertex AI", discovered: "35 min ago", risk: "low" },
  { id: "DSC-007", name: "HR Screening Bot", type: "Agent", source: "AWS Bedrock", discovered: "45 min ago", risk: "critical" },
];

const scanSchedules = [
  { name: "Full Network Scan", frequency: "Daily", lastRun: "2 hrs ago", duration: "4m 32s", covered: 85 },
  { name: "GitHub Repository Scan", frequency: "Continuous", lastRun: "Just now", duration: "12s", covered: 100 },
  { name: "Cloud Provider Audit", frequency: "Hourly", lastRun: "8 min ago", duration: "1m 15s", covered: 92 },
  { name: "Container Registry", frequency: "Daily", lastRun: "6 hrs ago", duration: "2m 08s", covered: 78 },
];

type ConnectorIconMap = {
  [key: string]: React.ReactNode;
};

const connectorIcons: ConnectorIconMap = {
  cloud: <Cloud className="w-4 h-4 text-electric" />,
  code: <Code className="w-4 h-4 text-emerald-500" />,
  "on-prem": <HardDrive className="w-4 h-5 text-amber-400" />,
};

export default function DiscoveryPage() {
  const [liveConns, setLiveConns] = useState<any[]>([]);
  useEffect(() => { connectorsApi.list().then(r => setLiveConns(r.connectors || [])).catch(() => {}); }, []);
  const conns = liveConns.length > 0 ? liveConns : fallbackConnectors;
  const activeConnectors = conns.filter((c: any) => c.status === "connected" || c.status === "scanning").length;
  const totalAssets = conns.reduce((s: number, c: any) => s + (c.assets_found || c.assetsFound || 0), 0);
  const criticalRisks = recentDiscoveries.filter((d) => d.risk === "critical" || d.risk === "high").length;
  const scannedPct = Math.round((activeConnectors / conns.length) * 100);

  return (
    <AppPage title="AI Discovery" subtitle="Automated discovery of AI assets across all environments">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><Radio className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Active Connectors</p><p className="text-xl font-bold text-foreground">{activeConnectors}/{conns.length}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><Database className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Assets Discovered</p><p className="text-xl font-bold text-emerald-500">{totalAssets}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center"><ScanLine className="w-5 h-5 text-red-400" /></div>
          <div><p className="text-xs text-muted-foreground">High/Critical Risks</p><p className="text-xl font-bold text-red-400">{criticalRisks}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><RefreshCw className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Scanned</p><p className="text-xl font-bold text-amber-400">{scannedPct}%</p></div>
        </CardContent></Card>
      </div>

      {/* Connectors + Recent Discoveries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Connectors</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {conns.map((c) => (
                <div key={c.name} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-accent/30 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-accent/40 border border-border/50 flex items-center justify-center">
                    {connectorIcons[c.type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{c.name}</span>
                      <Badge variant={
                        c.status === "connected" ? "success" :
                        c.status === "scanning" ? "info" :
                        c.status === "error" ? "destructive" : "secondary"
                      } className="text-[9px]">{c.status}</Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground">{c.lastScan} - {c.assetsFound} assets</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Recent Discoveries</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentDiscoveries.map((d) => (
                <div key={d.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-accent/30 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-accent/40 border border-border/50 flex items-center justify-center">
                    <Search className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{d.name}</span>
                      <span className="text-[10px] text-muted-foreground">{d.type}</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground">{d.source} - {d.discovered}</p>
                  </div>
                  <Badge variant={d.risk === "critical" ? "destructive" : d.risk === "high" ? "destructive" : d.risk === "medium" ? "warning" : "success"}>{d.risk}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scan Schedules */}
      <Card>
        <CardHeader><CardTitle>Scan Schedules</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {scanSchedules.map((s) => (
              <div key={s.name} className="p-4 rounded-xl bg-accent/30 border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{s.name}</span>
                  <Badge variant="info">{s.frequency}</Badge>
                </div>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p>Last: {s.lastRun}</p>
                  <p>Duration: {s.duration}</p>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Coverage</span>
                    <span className="text-foreground font-medium">{s.covered}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full rounded-full ${s.covered >= 90 ? "bg-emerald-500" : s.covered >= 80 ? "bg-electric" : "bg-amber-400"}`}
                      style={{ width: `${s.covered}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
