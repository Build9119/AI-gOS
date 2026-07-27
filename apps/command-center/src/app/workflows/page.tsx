"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, PauseCircle, CheckCircle, XCircle, Clock, GitBranch, Zap, ArrowRight, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { workflows as wfApi } from "@/lib/api";

const workflows = [
  { id: "WF-001", name: "Model Deployment Pipeline", status: "running", trigger: "Git Push", lastRun: "2 min ago", duration: "3m 42s", success: true, runs: 145 },
  { id: "WF-002", name: "Daily Compliance Scan", status: "running", trigger: "Schedule (Daily)", lastRun: "5 min ago", duration: "4m 12s", success: true, runs: 230 },
  { id: "WF-003", name: "Shadow AI Detection", status: "running", trigger: "Continuous", lastRun: "1 min ago", duration: "12s", success: true, runs: 1250 },
  { id: "WF-004", name: "Vendor Risk Assessment", status: "paused", trigger: "Manual", lastRun: "1 hr ago", duration: "8m 30s", success: true, runs: 67 },
  { id: "WF-005", name: "Approval Workflow", status: "running", trigger: "New Asset", lastRun: "10 min ago", duration: "45s", success: true, runs: 512 },
  { id: "WF-006", name: "Incident Response Playbook", status: "running", trigger: "Alert Raised", lastRun: "3 min ago", duration: "1m 28s", success: true, runs: 89 },
  { id: "WF-007", name: "Data Retention Cleanup", status: "stopped", trigger: "Schedule (Weekly)", lastRun: "2 days ago", duration: "6m 15s", success: false, runs: 48 },
  { id: "WF-008", name: "Model Retraining Cycle", status: "running", trigger: "Metric Threshold", lastRun: "8 min ago", duration: "15m 40s", success: true, runs: 34 },
];

const executions = [
  { id: "EX-001", workflow: "Model Deployment Pipeline", started: "2 min ago", duration: "3m 42s", status: "success", steps: 8, stepsPassed: 8 },
  { id: "EX-002", workflow: "Daily Compliance Scan", started: "5 min ago", duration: "4m 12s", status: "success", steps: 12, stepsPassed: 12 },
  { id: "EX-003", workflow: "Shadow AI Detection", started: "1 min ago", duration: "12s", status: "success", steps: 4, stepsPassed: 4 },
  { id: "EX-004", workflow: "Incident Response Playbook", started: "3 min ago", duration: "1m 28s", status: "success", steps: 6, stepsPassed: 6 },
  { id: "EX-005", workflow: "Vendor Risk Assessment", started: "1 hr ago", duration: "8m 30s", status: "success", steps: 10, stepsPassed: 10 },
  { id: "EX-006", workflow: "Approval Workflow", started: "10 min ago", duration: "45s", status: "success", steps: 3, stepsPassed: 3 },
  { id: "EX-007", workflow: "Data Retention Cleanup", started: "2 days ago", duration: "6m 15s", status: "failed", steps: 5, stepsPassed: 3 },
  { id: "EX-008", workflow: "Model Retraining Cycle", started: "8 min ago", duration: "15m 40s", status: "running", steps: 6, stepsPassed: 2 },
];

export default function WorkflowsPage() {
  const [liveWfs, setLiveWfs] = useState<any[]>([]);
  useEffect(() => { wfApi.list().then(r => setLiveWfs(r.workflows || r || [])).catch(() => {}); }, []);

  const runningWorkflows = workflows.filter((w) => w.status === "running").length;
  const pausedWorkflows = workflows.filter((w) => w.status === "paused").length;
  const totalRuns = workflows.reduce((s, w) => s + w.runs, 0);
  const successRate = ((workflows.filter((w) => w.success).length / workflows.length) * 100).toFixed(0);

  return (
    <AppPage title="Workflow Engine" subtitle="Automated workflows, triggers, executions, and history">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><PlayCircle className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Running</p><p className="text-xl font-bold text-emerald-500">{runningWorkflows}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><PauseCircle className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Paused / Stopped</p><p className="text-xl font-bold text-amber-400">{pausedWorkflows + workflows.filter((w) => w.status === "stopped").length}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><GitBranch className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Total Workflows</p><p className="text-xl font-bold text-foreground">{workflows.length}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center"><Zap className="w-5 h-5 text-neon-purple" /></div>
          <div><p className="text-xs text-muted-foreground">Success Rate</p><p className="text-xl font-bold text-neon-purple">{successRate}%</p></div>
        </CardContent></Card>
      </div>

      {/* Workflow Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {workflows.map((w) => (
          <Card key={w.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground truncate">{w.name}</span>
                <Badge variant={w.status === "running" ? "success" : w.status === "paused" ? "warning" : "secondary"} className="text-[9px]">{w.status}</Badge>
              </div>
              <div className="space-y-1 text-[10px] text-muted-foreground">
                <div className="flex items-center gap-1"><Zap className="w-3 h-3" /> {w.trigger}</div>
                <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> {w.lastRun} - {w.duration}</div>
                <div className="flex items-center gap-1"><RefreshCw className="w-3 h-3" /> {w.runs} runs</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Executions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Executions</CardTitle>
            <Badge variant="secondary" className="gap-1"><Clock className="w-3 h-3" /> Last 24 hrs</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                  {["Execution", "Workflow", "Started", "Duration", "Status", "Steps"].map((h) => (
                    <th key={h} className="text-left py-2 pr-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {executions.map((ex) => (
                  <tr key={ex.id} className="border-b border-border/30 hover:bg-accent/20 transition-colors">
                    <td className="py-2.5 pr-4 text-muted-foreground font-mono text-[10px]">{ex.id}</td>
                    <td className="py-2.5 pr-4 text-foreground font-medium">{ex.workflow}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground text-[10px]">{ex.started}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{ex.duration}</td>
                    <td className="py-2.5 pr-4">
                      <Badge variant={ex.status === "success" ? "success" : ex.status === "running" ? "info" : "destructive"}>{ex.status}</Badge>
                    </td>
                    <td className="py-2.5 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
                          <div className={`h-full rounded-full ${
                            ex.status === "failed" ? "bg-red-500" : "bg-emerald-500"
                          }`} style={{ width: `${(ex.stepsPassed / ex.steps) * 100}%` }} />
                        </div>
                        <span className="text-[10px] text-muted-foreground">{ex.stepsPassed}/{ex.steps}</span>
                      </div>
                    </td>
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
