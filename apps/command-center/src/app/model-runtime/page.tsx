"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Activity, Thermometer, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { models as mdlApi } from "@/lib/api";

const models = [
  { name: "GPT-4o", provider: "OpenAI", version: "2024-11-20", status: "active", latency: 42, cost: "$0.015/1K", context: "128K", throughput: 450 },
  { name: "Claude 3.5 Sonnet", provider: "Anthropic", version: "2024-10-22", status: "active", latency: 38, cost: "$0.012/1K", context: "200K", throughput: 520 },
  { name: "Gemini Ultra", provider: "Google", version: "1.0", status: "active", latency: 55, cost: "$0.010/1K", context: "100K", throughput: 380 },
  { name: "Llama 3.1 70B", provider: "Meta", version: "3.1", status: "active", latency: 65, cost: "$0.008/1K", context: "128K", throughput: 310 },
  { name: "Mistral Large 2", provider: "Mistral", version: "24.11", status: "active", latency: 48, cost: "$0.011/1K", context: "128K", throughput: 490 },
  { name: "GPT-4o Mini", provider: "OpenAI", version: "2024-11-20", status: "active", latency: 22, cost: "$0.002/1K", context: "128K", throughput: 890 },
  { name: "Claude 3 Haiku", provider: "Anthropic", version: "2024-10-22", status: "active", latency: 18, cost: "$0.003/1K", context: "200K", throughput: 950 },
  { name: "Gemini Flash", provider: "Google", version: "1.0", status: "active", latency: 25, cost: "$0.002/1K", context: "100K", throughput: 820 },
  { name: "Cohere Command R+", provider: "Cohere", version: "2024-08", status: "paused", latency: 72, cost: "$0.015/1K", context: "128K", throughput: 210 },
  { name: "BERT-Large", provider: "Google", version: "2.0", status: "paused", latency: 15, cost: "$0.001/1K", context: "512", throughput: 1200 },
];

export default function ModelRuntimePage() {
  const [liveModels, setLiveModels] = useState<any[]>([]);
  useEffect(() => { mdlApi.list().then(r => setLiveModels(r.models || r || [])).catch(() => {}); }, []);

  return (
    <AppPage title="Model Runtime" subtitle="AI model serving, routing, and performance monitoring">
      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Active Models</p><p className="text-2xl font-bold text-foreground mt-1">{models.filter(m => m.status === "active").length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Avg Latency (p50)</p><p className="text-2xl font-bold text-neon-purple mt-1">{(models.reduce((s, m) => s + m.latency, 0) / models.length).toFixed(0)}ms</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Total Throughput</p><p className="text-2xl font-bold text-emerald-500 mt-1">{models.reduce((s, m) => s + m.throughput, 0).toLocaleString()}/s</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Context Window Avg</p><p className="text-2xl font-bold text-electric mt-1">{(models.reduce((s, m) => s + parseInt(m.context), 0) / models.length / 1000).toFixed(0)}K</p></CardContent></Card>
      </div>

      {/* Model table */}
      <Card>
        <CardHeader><CardTitle>Deployed Models</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                  {["Model", "Provider", "Version", "Status", "Latency", "Cost", "Context", "Throughput"].map(h => (
                    <th key={h} className="text-left py-2 pr-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {models.map((m, i) => (
                  <tr key={i} className="border-b border-border/30 hover:bg-accent/20 transition-colors">
                    <td className="py-2.5 pr-4 text-foreground font-medium">{m.name}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground text-xs">{m.provider}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground text-xs">{m.version}</td>
                    <td className="py-2.5 pr-4"><Badge variant={m.status === "active" ? "success" : "secondary"}>{m.status}</Badge></td>
                    <td className="py-2.5 pr-4 text-foreground">{m.latency}ms</td>
                    <td className="py-2.5 pr-4 text-muted-foreground text-xs">{m.cost}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{m.context}</td>
                    <td className="py-2.5 pr-4 text-foreground">{m.throughput}/s</td>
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