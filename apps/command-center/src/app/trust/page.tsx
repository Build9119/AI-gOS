"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Award, Fingerprint, TrendingUp, TrendingDown, Star, CheckCircle, XCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { security } from "@/lib/api";

const attestations = [
  { id: "ATT-001", name: "SOC 2 Type II", status: "active", expires: "2026-12-15", scope: "All AI assets", score: 92 },
  { id: "ATT-002", name: "ISO 42001", status: "active", expires: "2026-10-01", scope: "AI Development", score: 78 },
  { id: "ATT-003", name: "HIPAA Compliance", status: "active", expires: "2027-01-20", scope: "Healthcare models", score: 95 },
  { id: "ATT-004", name: "EU AI Act Conformity", status: "in-progress", expires: "2026-09-30", scope: "High-risk systems", score: 58 },
  { id: "ATT-005", name: "NIST AI RMF", status: "active", expires: "2026-11-01", scope: "Risk management", score: 81 },
  { id: "ATT-006", name: "FedRAMP", status: "pending", expires: "2027-03-15", scope: "Government workloads", score: 0 },
];

const certifications = [
  { name: "AI Ethics Board Certified", issuer: "IEEE", issued: "2026-01", badge: "success" },
  { name: "Responsible AI Practitioner", issuer: "Microsoft", issued: "2026-03", badge: "info" },
  { name: "Data Privacy Certified", issuer: "IAPP", issued: "2025-11", badge: "success" },
  { name: "Model Safety Verified", issuer: "MLCommons", issued: "2026-06", badge: "purple" },
];

const trustHistory = [
  { date: "Jan 2026", score: 62, event: "Initial baseline assessment" },
  { date: "Feb 2026", score: 68, event: "SOC 2 certification completed" },
  { date: "Mar 2026", score: 71, event: "New governance policies enforced" },
  { date: "Apr 2026", score: 74, event: "Third-party audit passed" },
  { date: "May 2026", score: 78, event: "Shadow AI remediation began" },
  { date: "Jun 2026", score: 82, event: "All high-risk assets addressed" },
  { date: "Jul 2026", score: 85, event: "EU AI Act readiness initiated" },
];

export default function TrustPage() {
  const [liveSummary, setLiveSummary] = useState<any>(null);
  useEffect(() => { security.summary().then(r => setLiveSummary(r)).catch(() => {}); }, []);

  const activeAttestations = attestations.filter((a) => a.status === "active").length;
  const avgTrustScore = trustHistory[trustHistory.length - 1].score;
  const avgAttestationScore = (attestations.filter((a) => a.score > 0).reduce((s, a) => s + a.score, 0) / attestations.filter((a) => a.score > 0).length).toFixed(0);

  return (
    <AppPage title="Trust Center" subtitle="Trust scores, attestations, certifications, and compliance verification">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">AI Trust Score</p><p className="text-xl font-bold text-emerald-500">{avgTrustScore}/100</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><Award className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Active Attestations</p><p className="text-xl font-bold text-foreground">{activeAttestations}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center"><Star className="w-5 h-5 text-neon-purple" /></div>
          <div><p className="text-xs text-muted-foreground">Avg Attestation Score</p><p className="text-xl font-bold text-neon-purple">{avgAttestationScore}%</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><Fingerprint className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Certifications</p><p className="text-xl font-bold text-foreground">{certifications.length}</p></div>
        </CardContent></Card>
      </div>

      {/* Attestations + Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Attestations & Compliance</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attestations.map((a) => (
                <div key={a.id} className="p-3 rounded-xl bg-accent/30 border border-border/50">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      {a.status === "active" ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-amber-400" />}
                      <span className="text-sm font-medium text-foreground">{a.name}</span>
                    </div>
                    <Badge variant={a.status === "active" ? "success" : a.status === "in-progress" ? "info" : "warning"}>{a.status}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground ml-6">
                    <span>Expires: {a.expires} - Scope: {a.scope}</span>
                  </div>
                  {a.score > 0 && (
                    <div className="mt-2 ml-6">
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full" style={{
                          width: `${a.score}%`,
                          background: a.score >= 80 ? "#10b981" : a.score >= 60 ? "#00d4ff" : "#f59e0b",
                        }} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Certifications & Badges</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {certifications.map((c, i) => (
                <div key={i} className="p-3 rounded-xl bg-accent/30 border border-border/50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">Issued by {c.issuer} - {c.issued}</p>
                  </div>
                  <Badge variant={c.badge as any}>Verified</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Trust Score Timeline */}
      <Card>
        <CardHeader><CardTitle>Trust Score Evolution</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {trustHistory.map((h, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full border-2 ${
                    i === trustHistory.length - 1
                      ? "bg-emerald-500 border-emerald-500"
                      : "bg-transparent border-border"
                  }`} />
                  {i < trustHistory.length - 1 && <div className="w-px h-8 bg-border/30" />}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground font-mono">{h.date}</span>
                    <span className="text-sm font-bold" style={{ color: i === trustHistory.length - 1 ? "#10b981" : "#00d4ff" }}>{h.score}/100</span>
                    {i > 0 && (
                      h.score > trustHistory[i - 1].score
                        ? <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                        : <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{h.event}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
