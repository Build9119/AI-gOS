"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, Download, Calendar, Filter, Clock, User, FileText, Eye } from "lucide-react";
import { useState, useEffect } from "react";
import { audit as auditApi } from "@/lib/api";
import { CardSkeleton, KPISkeleton, TableSkeleton } from "@/components/ui/skeleton";

const fallbackEvents = [
  { id: "AUD-001", action: "Policy Enforcement", actor: "System", target: "Atlas-GPT", status: "passed", detail: "Ethics policy enforced on 3 assets", timestamp: "2 min ago", controls: 12 },
  { id: "AUD-002", action: "Risk Escalation", actor: "A. Chen", target: "AI-12 Detection", status: "flagged", detail: "Data leakage anomaly escalated to tier 2", timestamp: "5 min ago", controls: 4 },
  { id: "AUD-003", action: "Shadow AI Discovery", actor: "Scanner", target: "Marketing Dept", status: "warning", detail: "Unauthorized AI agent detected in staging", timestamp: "12 min ago", controls: 2 },
  { id: "AUD-004", action: "Compliance Scan", actor: "System", target: "Titan-Agent-3", status: "passed", detail: "Full compliance scan completed - 34 controls verified", timestamp: "18 min ago", controls: 34 },
  { id: "AUD-005", action: "Security Alert", actor: "Guardian", target: "Atlas-GPT", status: "critical", detail: "Prompt injection attempt blocked", timestamp: "24 min ago", controls: 8 },
  { id: "AUD-006", action: "Approval Granted", actor: "M. Johnson", target: "Deploy-New-Model", status: "passed", detail: "Deployment approved for Nova-LLM v2", timestamp: "31 min ago", controls: 6 },
  { id: "AUD-007", action: "Access Revoked", actor: "System", target: "Inactive User", status: "passed", detail: "Access revoked for 3 inactive accounts", timestamp: "45 min ago", controls: 3 },
  { id: "AUD-008", action: "Policy Update", actor: "L. Davis", target: "Data Privacy", status: "passed", detail: "Policy v1.4 approved and published", timestamp: "1 hr ago", controls: 9 },
  { id: "AUD-009", action: "Vendor Audit", actor: "System", target: "OpenAI Connector", status: "in-progress", detail: "Quarterly vendor risk assessment running", timestamp: "1.5 hrs ago", controls: 20 },
  { id: "AUD-010", action: "Data Export", actor: "R. Patel", target: "GDPR Report", status: "passed", detail: "GDPR compliance report exported", timestamp: "2 hrs ago", controls: 15 },
];

const calendarEvents = [
  { date: "2026-07-28", event: "SOC 2 Recertification", type: "external" },
  { date: "2026-08-05", event: "Internal Audit - Engineering", type: "internal" },
  { date: "2026-08-12", event: "EU AI Act Readiness Review", type: "regulatory" },
  { date: "2026-08-20", event: "Penetration Test", type: "security" },
  { date: "2026-09-01", event: "Quarterly Risk Assessment", type: "internal" },
  { date: "2026-09-15", event: "ISO 42001 Surveillance", type: "external" },
];

export default function AuditPage() {
  const [liveEvents, setLiveEvents] = useState<any[]>([]);
  useEffect(() => { auditApi.events().then(r => setLiveEvents(r.events || [])).catch(() => {}); }, []);
  const events = liveEvents.length > 0 ? liveEvents : fallbackEvents;

  const criticalEvents = events.filter((e) => e.status === "critical").length;
  const passedEvents = events.filter((e) => e.status === "passed").length;
  const flaggedEvents = events.filter((e) => ["flagged", "warning"].includes(e.status)).length;

  return (
    <AppPage title="Audit Center" subtitle="Comprehensive audit trail, export controls, and compliance calendar">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><ClipboardCheck className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Passed Checks</p><p className="text-xl font-bold text-emerald-500">{passedEvents}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><Filter className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Flagged Events</p><p className="text-xl font-bold text-amber-400">{flaggedEvents}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center"><Eye className="w-5 h-5 text-red-400" /></div>
          <div><p className="text-xs text-muted-foreground">Critical Alerts</p><p className="text-xl font-bold text-red-400">{criticalEvents}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><Download className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Exports Available</p><p className="text-xl font-bold text-foreground">8</p></div>
        </CardContent></Card>
      </div>

      {/* Audit Timeline + Compliance Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Audit Event Timeline</CardTitle>
              <Badge variant="info" className="gap-1"><Clock className="w-3 h-3" /> Real-time</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 max-h-[400px] overflow-y-auto">
              {events.map((ev) => (
                <div key={ev.id} className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-accent/50 transition-all">
                  <div className="flex flex-col items-center gap-1">
                    <div className={`w-2 h-2 rounded-full ${
                      ev.status === "critical" ? "bg-red-500" :
                      ev.status === "warning" || ev.status === "flagged" ? "bg-amber-500" :
                      ev.status === "in-progress" ? "bg-electric" : "bg-emerald-500"
                    }`} />
                    <div className="w-px h-full bg-border/30 min-h-[20px]" />
                  </div>
                  <div className="flex-1 min-w-0 pb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-foreground">{ev.action}</span>
                      <Badge variant={
                        ev.status === "critical" ? "destructive" :
                        ev.status === "warning" || ev.status === "flagged" ? "warning" :
                        ev.status === "in-progress" ? "info" : "success"
                      } className="text-[9px]">{ev.status}</Badge>
                      <span className="text-[10px] text-muted-foreground ml-auto">{ev.timestamp}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{ev.detail}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1"><User className="w-3 h-3" />{ev.actor}</span>
                      <span className="text-[10px] text-muted-foreground">{ev.controls} controls checked</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Compliance Calendar</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {calendarEvents.map((c, i) => (
                <div key={i} className="p-3 rounded-xl bg-accent/30 border border-border/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-electric" />
                    <span className="text-xs text-muted-foreground">{c.date}</span>
                  </div>
                  <p className="text-sm text-foreground font-medium mb-1">{c.event}</p>
                  <Badge variant={c.type === "external" ? "purple" : c.type === "regulatory" ? "warning" : "info"}>{c.type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Exports */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Audit Exports</CardTitle>
            <Badge variant="secondary" className="gap-1"><FileText className="w-3 h-3" /> CSV, PDF, JSON</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "Compliance Report Q2 2026", format: "PDF", size: "2.4 MB", date: "2 hrs ago", pages: 47 },
              { name: "Audit Trail Export", format: "CSV", size: "1.1 MB", date: "1 day ago", rows: 3400 },
              { name: "Risk Assessment Data", format: "JSON", size: "856 KB", date: "3 days ago", records: 1200 },
            ].map((exp, i) => (
              <div key={i} className="p-3 rounded-xl bg-accent/30 border border-border/50 flex items-center justify-between">
                <div>
                  <p className="text-sm text-foreground font-medium">{exp.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{exp.format} - {exp.size} - {exp.date}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="w-4 h-4 text-electric cursor-pointer hover:scale-110 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
