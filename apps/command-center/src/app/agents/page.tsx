"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot } from "lucide-react";
import { useState, useEffect } from "react";
import { agents as agentsApi } from "@/lib/api";
import { CardSkeleton, KPISkeleton, TableSkeleton } from "@/components/ui/skeleton";

const fallbackAgents = Array.from({ length: 8 }, (_, i) => ({
  name: ["Titan-Search","Spark-Chat","Quantum-Analysis","Fusion-Code","Stream-Data","Pulse-Monitor","Beacon-Alert","Vertex-Compute"][i],
  desc: ["search","conversation","analysis","coding","data","monitoring","security","compute"][i],
  status: ["running","running","running","running","running","running","error","stopped"][i],
  tools: ["WebSearch","Chat","DataAnalysis","CodeGen","Extract","Watch","Detect","Calculate"][i].split(","),
  approvals: i % 3,
  connections: 2 + (i % 4),
}));

export default function AgentsPage() {
  const [liveAgents, setLiveAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { agentsApi.list().then(a => setLiveAgents(Array.isArray(a) ? a : [])).catch(() => {}).finally(() => setLoading(false)); }, []);
  const agents = liveAgents.length > 0 ? liveAgents : fallbackAgents;
  return (
    <AppPage title="Agent Governance" subtitle="Visual network of all AI agents, connections, and workflows">
      {loading ? <div className="grid grid-cols-3 gap-5">{[1,2,3,4,5,6].map(i => <CardSkeleton key={i} />)}</div> : <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {agents.map((agent, i) => (
          <Card key={i} className="hover:border-neon-purple/25 transition-all duration-300 hover:-translate-y-1 group">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple/30 to-electric/30 border border-neon-purple/20 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-neon-purple" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{agent.name}</h3>
                    <p className="text-[10px] text-muted-foreground">Vector Store memory</p>
                  </div>
                </div>
                <Badge variant={agent.status === "active" ? "success" : agent.status === "paused" ? "warning" : "secondary"}>
                  {agent.status}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Autonomous AI agent for {agent.desc}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {(agent.tools || []).map((t: string, j: number) => (
                  <span key={j} className="px-2 py-0.5 rounded text-[9px] bg-accent/50 border border-border/50 text-muted-foreground">{t}</span>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border/50">
                <span>Approvals: {agent.approvals}</span>
                <span>{agent.connections} connections</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Network viz */}
      <Card className="mt-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Agent Network Topology</h3>
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live</span>
          </div>
          <div className="h-64 rounded-xl bg-muted/50 border border-border/50 overflow-hidden flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <Bot className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p className="text-sm">Agent network visualization</p>
              <p className="text-xs">Interactive topology coming soon</p>
            </div>
          </div>
        </CardContent>
      </Card>
      </>}
    </AppPage>
  );
}
