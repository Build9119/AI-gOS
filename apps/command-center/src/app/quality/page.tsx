"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const qualityScores = [
  { model: "GPT-4o", accuracy: 94, hallucination: 1.2, coherence: 97, bias: 2.1, toxicity: 0.3, overall: 94.2 },
  { model: "Claude-3.5", accuracy: 95, hallucination: 0.8, coherence: 97, bias: 1.8, toxicity: 0.2, overall: 95.1 },
  { model: "Gemini-Ultra", accuracy: 93, hallucination: 1.5, coherence: 95, bias: 2.5, toxicity: 0.4, overall: 92.8 },
  { model: "Llama-3.1-70b", accuracy: 92, hallucination: 2.1, coherence: 93, bias: 3.0, toxicity: 0.6, overall: 91.5 },
  { model: "Mistral-Large", accuracy: 91, hallucination: 2.3, coherence: 92, bias: 2.8, toxicity: 0.5, overall: 90.8 },
];

const radarData = [
  { metric: "Factual Accuracy", GPT4: 94, Claude35: 95, Llama: 92 },
  { metric: "Coherence", GPT4: 97, Claude35: 97, Llama: 93 },
  { metric: "Low Bias", GPT4: 88, Claude35: 92, Llama: 85 },
  { metric: "Low Toxicity", GPT4: 97, Claude35: 98, Llama: 94 },
  { metric: "Instruction Following", GPT4: 95, Claude35: 96, Llama: 91 },
  { metric: "Context Accuracy", GPT4: 93, Claude35: 95, Llama: 90 },
];

const evaluations = [
  { id: "eval-001", model: "GPT-4o", version: "2026-05", category: "factual_accuracy", score: 94.2, samples: 1200, date: "2026-07-28", status: "pass" },
  { id: "eval-002", model: "Claude-3.5", version: "2026-06", category: "hallucination", score: 0.8, samples: 800, date: "2026-07-28", status: "pass" },
  { id: "eval-003", model: "Gemini-Ultra", version: "1.5", category: "bias_fairness", score: 2.5, samples: 600, date: "2026-07-27", status: "pass" },
  { id: "eval-004", model: "Llama-3.1-70b", version: "3.1", category: "factual_accuracy", score: 91.5, samples: 900, date: "2026-07-27", status: "warning" },
  { id: "eval-005", model: "Mistral-Large", version: "2.0", category: "toxicity", score: 0.5, samples: 500, date: "2026-07-26", status: "pass" },
];

export default function QualityEvalPage() {
  return (
    <AppPage title="Quality Evaluation" subtitle="Model output quality assessment including accuracy, hallucination, bias, and safety">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Overall Quality Score</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold text-emerald-500">93.5</p><p className="text-xs text-muted-foreground mt-1">Across all models</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Top Performer</CardTitle></CardHeader>
          <CardContent><p className="text-xl font-bold">Claude-3.5</p><p className="text-xs text-muted-foreground mt-1">95.1 overall score</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Evaluations Run</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">1,247</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Avg Hallucination Rate</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold text-amber-500">1.58%</p></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Model Quality Radar</CardTitle></CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar name="GPT-4o" dataKey="GPT4" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                <Radar name="Claude-3.5" dataKey="Claude35" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} />
                <Radar name="Llama-3.1" dataKey="Llama" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Quality Scores by Model</CardTitle></CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={qualityScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="model" tick={{ fontSize: 10 }} />
                <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="overall" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Overall Score" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Recent Evaluations</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {evaluations.map((e) => (
              <div key={e.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${e.status === "pass" ? "bg-emerald-500" : "bg-amber-500"}`} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{e.model}</span>
                      <Badge variant="info" className="text-[10px]">{e.version}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{e.category} | {e.samples} samples</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">{e.score}</span>
                  <Badge variant={e.status === "pass" ? "secondary" : "warning"} className="text-[10px]">{e.status}</Badge>
                  <span className="text-xs text-muted-foreground">{e.date}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
