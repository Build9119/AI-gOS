"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const tasks = [
  { id: "task-001", name: "Daily Compliance Scan", type: "scheduled", schedule: "Every 6h", lastRun: "2h ago", status: "success", nextRun: "in 4h" },
  { id: "task-002", name: "Model Performance Check", type: "scheduled", schedule: "Every 1h", lastRun: "12m ago", status: "success", nextRun: "in 48m" },
  { id: "task-003", name: "Cost Report Generation", type: "scheduled", schedule: "Daily 00:00", lastRun: "12h ago", status: "success", nextRun: "in 12h" },
  { id: "task-004", name: "Shadow AI Detection", type: "event-driven", schedule: "On discovery", lastRun: "5m ago", status: "running", nextRun: "N/A" },
  { id: "task-005", name: "Policy Sync to Envoy", type: "event-driven", schedule: "On policy change", lastRun: "3h ago", status: "success", nextRun: "N/A" },
  { id: "task-006", name: "Vulnerability Scan", type: "scheduled", schedule: "Weekly Sun 02:00", lastRun: "2d ago", status: "success", nextRun: "in 5d" },
  { id: "task-007", name: "Incident Cleanup", type: "manual", schedule: "On demand", lastRun: "1d ago", status: "failed", nextRun: "N/A" },
  { id: "task-008", name: "Model Retraining Trigger", type: "condition", schedule: "Accuracy < 90%", lastRun: "4h ago", status: "success", nextRun: "N/A" },
];

export default function TaskAutomationPage() {
  return (
    <AppPage title="Task Automation" subtitle="Scheduled, event-driven, and condition-based automated task execution">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Tasks</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">24</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Active</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">18</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Executions (24h)</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">147</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Success Rate</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold text-emerald-500">98.7%</p></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Task Definitions</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tasks.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{t.name}</span>
                    <Badge variant={t.type === "scheduled" ? "default" : t.type === "event-driven" ? "secondary" : "info"} className="text-[10px]">{t.type}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{t.schedule}</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-right">
                  <div>
                    <p className="text-muted-foreground">Last</p>
                    <p>{t.lastRun}</p>
                  </div>
                  <div>
                    <Badge variant={t.status === "success" ? "secondary" : t.status === "running" ? "default" : "destructive"} className="text-[10px]">{t.status}</Badge>
                    <p className="text-muted-foreground mt-1">{t.nextRun}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppPage>
  );
}
