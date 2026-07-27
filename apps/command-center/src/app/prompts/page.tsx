"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Copy, Edit, BarChart3, Users, Clock, CheckCircle, AlertTriangle, Sparkles, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";
import { prompts as ptApi } from "@/lib/api";

const promptLibrary = [
  { id: "PRM-001", name: "Customer Support Response", category: "Support", model: "GPT-4o", version: "3.2.1", status: "published", usage: 12500, avgTokens: 340, rating: 4.7 },
  { id: "PRM-002", name: "Code Review Summary", category: "Engineering", model: "Claude 4", version: "2.0.0", status: "published", usage: 8400, avgTokens: 520, rating: 4.5 },
  { id: "PRM-003", name: "Risk Assessment Prompt", category: "Governance", model: "Nova-LLM", version: "1.5.0", status: "published", usage: 3600, avgTokens: 890, rating: 4.8 },
  { id: "PRM-004", name: "Compliance Check Template", category: "Compliance", model: "GPT-4o", version: "2.1.0", status: "draft", usage: 0, avgTokens: 1200, rating: 0 },
  { id: "PRM-005", name: "Data Extraction Pipeline", category: "Data", model: "Mistral-L", version: "1.2.0", status: "published", usage: 21000, avgTokens: 280, rating: 4.6 },
  { id: "PRM-006", name: "Sentiment Analysis", category: "Analytics", model: "FinBERT", version: "4.0.1", status: "published", usage: 32000, avgTokens: 150, rating: 4.9 },
  { id: "PRM-007", name: "Contract Clause Analyzer", category: "Legal", model: "Claude 4", version: "2.3.0", status: "published", usage: 5800, avgTokens: 750, rating: 4.4 },
  { id: "PRM-008", name: "Marketing Copy Generator", category: "Marketing", model: "GPT-4o", version: "1.8.0", status: "archived", usage: 7200, avgTokens: 410, rating: 4.1 },
  { id: "PRM-009", name: "Prompt Injection Guard", category: "Security", model: "All Models", version: "1.0.0", status: "published", usage: 45000, avgTokens: 60, rating: 4.9 },
  { id: "PRM-010", name: "Model Bias Detection", category: "Governance", model: "Nova-LLM", version: "2.0.0", status: "draft", usage: 0, avgTokens: 950, rating: 0 },
];

const guardrails = [
  { name: "Prompt Injection Filter", type: "security", ruleCount: 12, blocked: 340, alertRate: "0.02%" },
  { name: "PII Redaction", type: "privacy", ruleCount: 8, blocked: 120, alertRate: "0.01%" },
  { name: "Content Moderation", type: "content", ruleCount: 15, blocked: 89, alertRate: "0.04%" },
  { name: "Token Budget Limit", type: "cost", ruleCount: 4, blocked: 56, alertRate: "0.01%" },
];

export default function PromptsPage() {
  const [livePts, setLivePts] = useState<any[]>([]);
  useEffect(() => { ptApi.list().then(r => setLivePts(r.prompts || r || [])).catch(() => {}); }, []);

  const publishedPrompts = promptLibrary.filter((p) => p.status === "published").length;
  const draftPrompts = promptLibrary.filter((p) => p.status === "draft").length;
  const totalUsage = promptLibrary.reduce((s, p) => s + p.usage, 0);
  const avgRating = (promptLibrary.filter((p) => p.rating > 0).reduce((s, p) => s + p.rating, 0) / promptLibrary.filter((p) => p.rating > 0).length).toFixed(1);
  const totalBlocked = guardrails.reduce((s, g) => s + g.blocked, 0);

  return (
    <AppPage title="Prompt Management" subtitle="Prompt library, version control, usage analytics, and guardrails">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><FileText className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Published</p><p className="text-xl font-bold text-foreground">{publishedPrompts}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><Edit className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Drafts</p><p className="text-xl font-bold text-amber-400">{draftPrompts}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><BarChart3 className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Total Invocations</p><p className="text-xl font-bold text-emerald-500">{totalUsage.toLocaleString()}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center"><Star className="w-5 h-5 text-neon-purple fill-neon-purple" /></div>
          <div><p className="text-xs text-muted-foreground">Avg Rating</p><p className="text-xl font-bold text-neon-purple">{avgRating}</p></div>
        </CardContent></Card>
      </div>

      {/* Prompts Table */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Prompt Library</CardTitle>
            <Badge variant="info" className="gap-1"><Sparkles className="w-3 h-3" /> {promptLibrary.length} prompts</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                  {["Prompt", "Category", "Model", "Version", "Status", "Usage", "Avg Tokens", "Rating"].map((h) => (
                    <th key={h} className="text-left py-2 pr-3 font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {promptLibrary.map((p) => (
                  <tr key={p.id} className="border-b border-border/30 hover:bg-accent/20 transition-colors">
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-muted-foreground" />
                        <span className="text-foreground font-medium whitespace-nowrap">{p.name}</span>
                        <span className="text-[9px] text-muted-foreground">{p.id}</span>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3"><Badge variant="secondary">{p.category}</Badge></td>
                    <td className="py-2.5 pr-3 text-muted-foreground text-[10px]">{p.model}</td>
                    <td className="py-2.5 pr-3"><Badge variant="secondary">v{p.version}</Badge></td>
                    <td className="py-2.5 pr-3">
                      <Badge variant={p.status === "published" ? "success" : p.status === "draft" ? "secondary" : "warning"}>{p.status}</Badge>
                    </td>
                    <td className="py-2.5 pr-3 text-muted-foreground">{p.usage.toLocaleString()}</td>
                    <td className="py-2.5 pr-3 text-muted-foreground">{p.avgTokens}</td>
                    <td className="py-2.5 pr-3">
                      {p.rating > 0 ? (
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span className="text-foreground">{p.rating}</span>
                        </div>
                      ) : <span className="text-muted-foreground">--</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Guardrails */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Guardrails Overview</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {guardrails.map((g) => (
                <div key={g.name} className="p-3 rounded-xl bg-accent/30 border border-border/50">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <ShieldIcon type={g.type} />
                      <span className="text-sm font-medium text-foreground">{g.name}</span>
                    </div>
                    <Badge variant={g.type === "security" ? "destructive" : g.type === "privacy" ? "purple" : g.type === "cost" ? "info" : "warning"}>{g.type}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                    <span>{g.ruleCount} rules</span>
                    <span>Blocked: {g.blocked}</span>
                    <span>Rate: {g.alertRate}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Usage by Category</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {["Support", "Engineering", "Governance", "Data", "Analytics", "Legal", "Marketing", "Security"].map((cat) => {
                const catPrompts = promptLibrary.filter((p) => p.category === cat);
                const catUsage = catPrompts.reduce((s, p) => s + p.usage, 0);
                const maxUsage = 45000;
                return (
                  <div key={cat} className="flex items-center gap-2">
                    <span className="w-20 text-[10px] text-foreground font-medium flex-shrink-0">{cat}</span>
                    <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-electric to-neon-purple" style={{ width: `${(catUsage / maxUsage) * 100}%` }} />
                    </div>
                    <span className="text-[10px] text-muted-foreground w-16 text-right">{catUsage.toLocaleString()}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppPage>
  );
}

function ShieldIcon({ type }: { type: string }) {
  const colors: Record<string, string> = {
    security: "text-red-400",
    privacy: "text-neon-purple",
    cost: "text-electric",
    content: "text-amber-400",
  };
  return (
    <svg className={`w-4 h-4 ${colors[type] || "text-muted-foreground"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function Star({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
