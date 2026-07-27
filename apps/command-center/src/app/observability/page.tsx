"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Server, BarChart3, AlertCircle, CheckCircle, Clock, Radio, Wifi } from "lucide-react";
import { useState, useEffect } from "react";
import { data } from "@/lib/api";

const services = [
  { name: "Atlas-GPT Inference", status: "healthy", uptime: "99.97%", latency: "145ms", requests: "2.4K/min", errors: "0.01%" },
  { name: "Titan-Agent Runtime", status: "healthy", uptime: "99.92%", latency: "89ms", requests: "8.1K/min", errors: "0.03%" },
  { name: "Nova-LLM API", status: "healthy", uptime: "99.88%", latency: "210ms", requests: "5.6K/min", errors: "0.05%" },
  { name: "Sentinel Monitoring", status: "healthy", uptime: "99.99%", latency: "32ms", requests: "12.3K/min", errors: "0.00%" },
  { name: "Compliance Scanner", status: "degraded", uptime: "97.20%", latency: "1.2s", requests: "0.8K/min", errors: "2.10%" },
  { name: "Vector Store (Pinecone)", status: "healthy", uptime: "99.95%", latency: "45ms", requests: "15.2K/min", errors: "0.02%" },
  { name: "Model Registry API", status: "healthy", uptime: "99.91%", latency: "67ms", requests: "3.4K/min", errors: "0.01%" },
  { name: "Guardian Security", status: "healthy", uptime: "99.98%", latency: "18ms", requests: "22.1K/min", errors: "0.00%" },
];

const recentIncidents = [
  { id: "INC-001", service: "Compliance Scanner", severity: "major", status: "resolved", duration: "4m 23s", time: "2 hrs ago", summary: "Scan queue backlog caused timeout issues" },
  { id: "INC-002", service: "Nova-LLM API", severity: "minor", status: "resolved", duration: "1m 05s", time: "6 hrs ago", summary: "Spike in p99 latency due to cache miss" },
  { id: "INC-003", service: "Vector Store", severity: "minor", status: "resolved", duration: "45s", time: "1 day ago", summary: "Connection pool exhaustion on query burst" },
  { id: "INC-004", service: "Model Registry", severity: "major", status: "resolved", duration: "3m 12s", time: "3 days ago", summary: "Deployment sync failure after config update" },
];

const traceData = [
  { trace: "/v1/chat/completions", p50: "210ms", p95: "580ms", p99: "1.2s", calls: "142K", errorRate: "0.08%" },
  { trace: "/v1/embeddings", p50: "85ms", p95: "220ms", p99: "450ms", calls: "89K", errorRate: "0.02%" },
  { trace: "/v1/agents/execute", p50: "1.4s", p95: "3.2s", p99: "5.8s", calls: "34K", errorRate: "0.15%" },
  { trace: "/v1/compliance/scan", p50: "4.2s", p95: "12.1s", p99: "18.5s", calls: "8K", errorRate: "0.45%" },
];

export default function ObservabilityPage() {
  const healthyServices = services.filter((s) => s.status === "healthy").length;
  const degradedServices = services.filter((s) => s.status === "degraded").length;
  const avgUptime = (services.reduce((s, svc) => s + parseFloat(svc.uptime), 0) / services.length).toFixed(2);

  return (
    <AppPage title="Observability" subtitle="Service health, metrics, traces, logs, and uptime monitoring">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><CheckCircle className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Healthy Services</p><p className="text-xl font-bold text-emerald-500">{healthyServices}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><AlertCircle className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Degraded</p><p className="text-xl font-bold text-amber-400">{degradedServices}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><Radio className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Avg Uptime</p><p className="text-xl font-bold text-electric">{avgUptime}%</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center"><BarChart3 className="w-5 h-5 text-neon-purple" /></div>
          <div><p className="text-xs text-muted-foreground">Total Traces</p><p className="text-xl font-bold text-neon-purple">273K</p></div>
        </CardContent></Card>
      </div>

      {/* Service Health Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {services.map((svc) => (
          <Card key={svc.name}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Server className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground truncate">{svc.name}</span>
                </div>
                <div className={`w-2.5 h-2.5 rounded-full ${
                  svc.status === "healthy" ? "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]" :
                  "bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.5)]"
                }`} />
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div><span className="text-muted-foreground">Uptime</span><p className="text-foreground font-medium">{svc.uptime}</p></div>
                <div><span className="text-muted-foreground">Latency</span><p className="text-foreground font-medium">{svc.latency}</p></div>
                <div><span className="text-muted-foreground">Requests</span><p className="text-foreground font-medium">{svc.requests}</p></div>
                <div><span className="text-muted-foreground">Errors</span><p className="text-foreground font-medium">{svc.errors}</p></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Traces + Incidents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Endpoint Traces</CardTitle></CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                    {["Endpoint", "p50", "p95", "p99", "Calls", "Errors"].map((h) => (
                      <th key={h} className="text-left py-2 pr-3 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {traceData.map((t, i) => (
                    <tr key={i} className="border-b border-border/30 hover:bg-accent/20 transition-colors">
                      <td className="py-2.5 pr-3 text-foreground font-mono text-[11px]">{t.trace}</td>
                      <td className="py-2.5 pr-3 text-muted-foreground">{t.p50}</td>
                      <td className="py-2.5 pr-3 text-amber-400">{t.p95}</td>
                      <td className="py-2.5 pr-3 text-red-400">{t.p99}</td>
                      <td className="py-2.5 pr-3 text-muted-foreground">{t.calls}</td>
                      <td className="py-2.5 pr-3">{parseFloat(t.errorRate) > 0.1 ? <span className="text-red-400">{t.errorRate}</span> : <span className="text-emerald-500">{t.errorRate}</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Recent Incidents</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentIncidents.map((inc) => (
                <div key={inc.id} className="p-3 rounded-xl bg-accent/30 border border-border/50">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{inc.service}</span>
                      <Badge variant={inc.severity === "major" ? "destructive" : "warning"}>{inc.severity}</Badge>
                    </div>
                    <Badge variant={inc.status === "resolved" ? "success" : "warning"}>{inc.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{inc.summary}</p>
                  <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{inc.time}</span>
                    <span>Duration: {inc.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppPage>
  );
}
