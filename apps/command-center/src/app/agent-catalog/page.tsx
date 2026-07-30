"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const catalogAgents = [
  { id: "agt-001", name: "Titan-Search", category: "search", description: "Enterprise search with RAG", author: "AI-GOS Labs", rating: 4.8, downloads: 15420, version: "2.1.0", compliance: ["SOC 2"], status: "certified" },
  { id: "agt-002", name: "Spark-Chat", category: "conversation", description: "Multi-turn dialogue agent", author: "AI-GOS Labs", rating: 4.6, downloads: 28300, version: "3.0.0", compliance: ["SOC 2"], status: "certified" },
  { id: "agt-003", name: "Quantum-Analysis", category: "analytics", description: "Data analysis and visualization", author: "AI-GOS Labs", rating: 4.4, downloads: 8910, version: "1.5.0", compliance: ["SOC 2", "GDPR"], status: "certified" },
  { id: "agt-004", name: "Sentinel", category: "security", description: "Security monitoring and threat detection", author: "AI-GOS Security", rating: 4.9, downloads: 12300, version: "1.0.0", compliance: ["SOC 2", "ISO 27001"], status: "certified" },
  { id: "agt-005", name: "CodeForge", category: "developer", description: "Code generation and review assistant", author: "AI-GOS Labs", rating: 4.5, downloads: 19800, version: "2.0.0", compliance: [], status: "certified" },
  { id: "agt-006", name: "DataForge", category: "analytics", description: "ETL pipeline builder agent", author: "Community", rating: 3.8, downloads: 1200, version: "0.5.0", compliance: [], status: "community" },
];

const categories = [
  { name: "search", count: 5 },
  { name: "conversation", count: 8 },
  { name: "analytics", count: 6 },
  { name: "security", count: 3 },
  { name: "developer", count: 7 },
  { name: "automation", count: 4 },
];

export default function AgentCatalogPage() {
  return (
    <AppPage title="Agent Catalog" subtitle="Curated marketplace of AI agents for every enterprise use case">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {categories.map((c) => (
          <Card key={c.name}>
            <CardHeader className="pb-2"><CardTitle className="text-sm capitalize text-muted-foreground">{c.name}</CardTitle></CardHeader>
            <CardContent><p className="text-2xl font-bold">{c.count}</p><p className="text-xs text-muted-foreground">agents</p></CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {catalogAgents.map((agent) => (
          <Card key={agent.id}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">{agent.name}</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1 capitalize">{agent.category}</p>
                </div>
                <Badge variant={agent.status === "certified" ? "secondary" : "info"} className="text-[10px]">{agent.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground mb-3">{agent.description}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">v{agent.version}</span>
                <span className="text-amber-500">{agent.rating} ★</span>
              </div>
              <div className="flex items-center justify-between text-xs mt-1">
                <span className="text-muted-foreground">{agent.downloads.toLocaleString()} downloads</span>
                <span className="text-muted-foreground">{agent.author}</span>
              </div>
              {agent.compliance.length > 0 && (
                <div className="flex gap-1 mt-2">
                  {agent.compliance.map((c) => (
                    <Badge key={c} variant="info" className="text-[8px]">{c}</Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </AppPage>
  );
}
