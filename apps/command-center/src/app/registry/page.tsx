"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookMarked, GitBranch, Layers, Tag, Download, Clock, ArrowUpRight, Database } from "lucide-react";
import { useState, useEffect } from "react";
import { data } from "@/lib/api";

const modelRegistry = [
  { id: "MOD-001", name: "GPT-4o", provider: "OpenAI", version: "2026-01", status: "production", deployments: 3, license: "Commercial", latency: "1.2s" },
  { id: "MOD-002", name: "Claude 4 Opus", provider: "Anthropic", version: "3.0.0", status: "production", deployments: 2, license: "Commercial", latency: "1.8s" },
  { id: "MOD-003", name: "Llama 4.0", provider: "Meta", version: "4.0.0", status: "staging", deployments: 1, license: "Open", latency: "2.1s" },
  { id: "MOD-004", name: "FinBERT", provider: "Custom", version: "2.1.0", status: "production", deployments: 2, license: "Proprietary", latency: "0.4s" },
  { id: "MOD-005", name: "CodeLlama-70B", provider: "Meta", version: "1.5.0", status: "deprecated", deployments: 0, license: "Open", latency: "-" },
  { id: "MOD-006", name: "Mistral-Large", provider: "Mistral", version: "2.0.0", status: "production", deployments: 4, license: "Commercial", latency: "1.5s" },
  { id: "MOD-007", name: "Gemini 2.0", provider: "Google", version: "2026-03", status: "staging", deployments: 1, license: "Commercial", latency: "0.9s" },
  { id: "MOD-008", name: "Sentiment-Analyzer", provider: "Custom", version: "3.2.1", status: "production", deployments: 5, license: "Proprietary", latency: "0.2s" },
];

const agentRegistry = [
  { id: "AGT-001", name: "Titan-Agent-3", type: "Autonomous", version: "1.8.0", status: "running", uptime: "99.8%", tasks: 1240 },
  { id: "AGT-002", name: "Sentinel-Monitor", type: "Monitoring", version: "2.0.1", status: "running", uptime: "99.9%", tasks: 5600 },
  { id: "AGT-003", name: "Data-Sync-Agent", type: "Pipeline", version: "1.3.0", status: "running", uptime: "97.2%", tasks: 890 },
  { id: "AGT-004", name: "Auto-Responder", type: "Chat", version: "2.1.0", status: "paused", uptime: "95.0%", tasks: 3200 },
  { id: "AGT-005", name: "Compliance-Scanner", type: "Audit", version: "0.9.0", status: "running", uptime: "99.5%", tasks: 2100 },
];

export default function RegistryPage() {
  const prodModels = modelRegistry.filter((m) => m.status === "production").length;
  const runningAgents = agentRegistry.filter((a) => a.status === "running").length;
  const totalDeployments = modelRegistry.reduce((s, m) => s + m.deployments, 0);
  const avgUptime = (agentRegistry.reduce((s, a) => s + parseFloat(a.uptime), 0) / agentRegistry.length).toFixed(1);

  return (
    <AppPage title="Registry" subtitle="Model registry, agent registry, and version tracking">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center"><Database className="w-5 h-5 text-neon-purple" /></div>
          <div><p className="text-xs text-muted-foreground">Registered Models</p><p className="text-xl font-bold text-foreground">{modelRegistry.length}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><Layers className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Production Models</p><p className="text-xl font-bold text-emerald-500">{prodModels}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><GitBranch className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Registered Agents</p><p className="text-xl font-bold text-foreground">{agentRegistry.length}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><Clock className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Avg Agent Uptime</p><p className="text-xl font-bold text-amber-400">{avgUptime}%</p></div>
        </CardContent></Card>
      </div>

      {/* Model Registry + Agent Registry */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Model Registry</CardTitle>
              <Badge variant="purple" className="gap-1"><Tag className="w-3 h-3" /> {totalDeployments} deployments</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                    {["Model", "Provider", "Version", "Status", "Deployments", "Latency"].map((h) => (
                      <th key={h} className="text-left py-2 pr-3 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {modelRegistry.map((m) => (
                    <tr key={m.id} className="border-b border-border/30 hover:bg-accent/20 transition-colors">
                      <td className="py-2 pr-3"><span className="text-foreground font-medium">{m.name}</span><br /><span className="text-[9px] text-muted-foreground">{m.id}</span></td>
                      <td className="py-2 pr-3 text-muted-foreground">{m.provider}</td>
                      <td className="py-2 pr-3 text-muted-foreground">{m.version}</td>
                      <td className="py-2 pr-3"><Badge variant={m.status === "production" ? "success" : m.status === "staging" ? "info" : "secondary"}>{m.status}</Badge></td>
                      <td className="py-2 pr-3 text-foreground">{m.deployments}</td>
                      <td className="py-2 pr-3 text-muted-foreground">{m.latency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Agent Registry</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {agentRegistry.map((a) => (
                <div key={a.id} className="p-3 rounded-xl bg-accent/30 border border-border/50">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{a.name}</span>
                      <span className="text-[10px] text-muted-foreground">{a.id}</span>
                    </div>
                    <Badge variant={a.status === "running" ? "success" : "warning"}>{a.status}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Type: {a.type}</span>
                    <span>v{a.version}</span>
                    <span>Uptime: {a.uptime}</span>
                    <span>Tasks: {a.tasks.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Version History */}
      <Card>
        <CardHeader><CardTitle>Recent Version History</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              { entity: "Atlas-GPT", type: "Model", version: "2.4.1", change: "Updated inference pipeline", by: "A. Chen", date: "2 hrs ago", status: "live" },
              { entity: "Titan-Agent-3", type: "Agent", version: "1.8.0", change: "Reduced latency by 30%", by: "G. Liu", date: "4 hrs ago", status: "live" },
              { entity: "Nova-LLM", type: "Model", version: "3.0.2", change: "Fine-tuned on custom dataset", by: "B. Martinez", date: "6 hrs ago", status: "rollback-available" },
              { entity: "Sentinel-Monitor", type: "Agent", version: "2.0.1", change: "Added threat detection module", by: "D. Kim", date: "1 day ago", status: "live" },
              { entity: "FinBERT", type: "Model", version: "2.1.0", change: "Improved sentiment accuracy", by: "M. Johnson", date: "2 days ago", status: "live" },
            ].map((v, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent/30 transition-all">
                <div className="w-8 h-8 rounded-lg bg-accent/30 border border-border/50 flex items-center justify-center">
                  <BookMarked className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{v.entity}</span>
                    <Badge variant="secondary">v{v.version}</Badge>
                    <Badge variant={v.type === "Model" ? "info" : "purple"}>{v.type}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{v.change} - by {v.by} - {v.date}</p>
                </div>
                <Badge variant={v.status === "live" ? "success" : "warning"}>{v.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
