"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const catalogModels = [
  { id: "mdl-001", name: "GPT-4o", provider: "OpenAI", category: "llm", cost: "$0.01/1K", latency: "850ms", context: "128K", capabilities: ["text", "vision", "code", "function calling"], rating: 4.8, downloads: 45000 },
  { id: "mdl-002", name: "Claude 3.5 Sonnet", provider: "Anthropic", category: "llm", cost: "$0.012/1K", latency: "720ms", context: "200K", capabilities: ["text", "code", "function calling"], rating: 4.7, downloads: 38000 },
  { id: "mdl-003", name: "Gemini Ultra", provider: "Google", category: "llm", cost: "$0.008/1K", latency: "950ms", context: "1M", capabilities: ["text", "vision", "multimodal"], rating: 4.5, downloads: 29000 },
  { id: "mdl-004", name: "Llama 3.1 70B", provider: "Meta", category: "open-source", cost: "$0.002/1K", latency: "1100ms", context: "128K", capabilities: ["text", "code"], rating: 4.3, downloads: 52000 },
  { id: "mdl-005", name: "Mistral Large", provider: "Mistral AI", category: "open-source", cost: "$0.003/1K", latency: "800ms", context: "32K", capabilities: ["text", "code", "multilingual"], rating: 4.4, downloads: 21000 },
  { id: "mdl-006", name: "GPT-4o-mini", provider: "OpenAI", category: "llm", cost: "$0.003/1K", latency: "120ms", context: "128K", capabilities: ["text", "vision", "code"], rating: 4.6, downloads: 35000 },
  { id: "mdl-007", name: "Claude 3 Haiku", provider: "Anthropic", category: "llm", cost: "$0.002/1K", latency: "95ms", context: "48K", capabilities: ["text", "code"], rating: 4.5, downloads: 22000 },
];

const providerCounts = [
  { provider: "OpenAI", count: 3 },
  { provider: "Anthropic", count: 2 },
  { provider: "Google", count: 2 },
  { provider: "Meta", count: 1 },
  { provider: "Mistral AI", count: 1 },
  { provider: "Amazon", count: 1 },
  { provider: "Cohere", count: 1 },
  { provider: "AI-GOS Private", count: 2 },
];

export default function ModelCatalogPage() {
  return (
    <AppPage title="Model Catalog" subtitle="Enterprise model registry with benchmarks, costs, and compliance data">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-6">
        {providerCounts.map((p) => (
          <Card key={p.provider}>
            <CardHeader className="pb-2"><CardTitle className="text-xs text-muted-foreground truncate">{p.provider}</CardTitle></CardHeader>
            <CardContent><p className="text-xl font-bold">{p.count}</p></CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {catalogModels.map((m) => (
          <Card key={m.id}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">{m.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">{m.provider}</p>
                </div>
                <Badge variant={m.category === "llm" ? "default" : "secondary"} className="text-[10px] capitalize">{m.category}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                <div><span className="block font-medium">{m.cost}</span><span className="text-muted-foreground">Cost</span></div>
                <div><span className="block font-medium">{m.latency}</span><span className="text-muted-foreground">Latency</span></div>
                <div><span className="block font-medium">{m.context}</span><span className="text-muted-foreground">Context</span></div>
              </div>
              <div className="flex flex-wrap gap-1 mb-2">
                {m.capabilities.map((c) => (
                  <Badge key={c} variant="info" className="text-[8px]">{c}</Badge>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="text-amber-500">{m.rating} ★</span>
                <span>{m.downloads.toLocaleString()} deployments</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AppPage>
  );
}
