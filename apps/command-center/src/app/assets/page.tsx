"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Search, Filter } from "lucide-react";

const assets = Array.from({ length: 24 }, (_, i) => ({
  id: `ai-${i}`,
  name: ["Atlas-GPT", "Nova-LLM", "Aurora-BERT", "Odin-GenAI", "Vega-ML", "Sage-NLP", "Luna-CV", "Aether-RL"][i % 8],
  type: ["LLM", "Chatbot", "AI Agent", "Copilot", "Recommendation", "Classification", "Generation", "Analytics"][i % 8],
  owner: ["Alice Chen", "Bob Martinez", "Carol Smith", "David Kim"][i % 4],
  dept: ["Engineering", "Marketing", "Finance", "HR", "Operations", "Legal", "Product"][i % 7],
  risk: +(30 + Math.random() * 60).toFixed(0),
  trust: +(50 + Math.random() * 45).toFixed(0),
  status: ["active", "active", "active", "paused", "review"][i % 5],
  cost: +(500 + Math.random() * 30000).toFixed(0),
}));

export default function AssetsPage() {
  return (
    <AppPage title="AI Asset Discovery" subtitle="Complete inventory of all AI systems across your enterprise">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Total Assets</p><p className="text-2xl font-bold text-foreground mt-1">{assets.length}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Active</p><p className="text-2xl font-bold text-emerald-500 mt-1">{assets.filter(a => a.status === "active").length}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">High Risk</p><p className="text-2xl font-bold text-red-400 mt-1">{assets.filter(a => a.risk > 70).length}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Monthly Spend</p><p className="text-2xl font-bold text-foreground mt-1">${assets.reduce((s, a) => s + a.cost, 0).toLocaleString()}</p></CardContent></Card>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2">
          {["All Types", "LLM", "Chatbot", "AI Agent", "Copilot", "Recommendation", "Classification"].map((type) => (
            <button key={type} className="px-3 py-1.5 rounded-lg text-xs font-medium border border-border/50 text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all">
              {type}
            </button>
          ))}
        </div>

        {/* Asset Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {assets.map((asset) => (
            <Card key={asset.id} className="hover:border-electric/20 transition-all duration-300 hover:-translate-y-1 group">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{asset.name}</h3>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{asset.type}</p>
                  </div>
                  <Badge variant={asset.status === "active" ? "success" : asset.status === "paused" ? "warning" : "secondary"}>
                    {asset.status}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <Badge variant={asset.risk > 70 ? "destructive" : asset.risk > 50 ? "warning" : "success"}>
                    Risk: {asset.risk}
                  </Badge>
                  <Badge variant={asset.trust > 80 ? "success" : "info"}>
                    Trust: {asset.trust}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border/50">
                  <span>{asset.owner} · {asset.dept}</span>
                  <span>${asset.cost.toLocaleString()}/mo</span>
                </div>

                {/* Trust bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1">
                    <span>Trust Score</span>
                    <span>{asset.trust}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-electric transition-all duration-700" style={{ width: `${asset.trust}%` }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppPage>
  );
}
