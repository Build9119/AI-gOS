"use client";
import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const pendingItems = [
  { id: "REV-001", asset: "Atlas-LLM", type: "Deployment Approval", requester: "Alice Chen", priority: "high", submitted: "2h ago", status: "pending" },
  { id: "REV-002", asset: "Nova-Chatbot", type: "Policy Exception", requester: "Bob Martinez", priority: "critical", submitted: "4h ago", status: "pending" },
  { id: "REV-003", asset: "Aurora-Analytics", type: "Model Update", requester: "Carol Smith", priority: "medium", submitted: "1d ago", status: "pending" },
  { id: "REV-004", asset: "Odin-Search", type: "Access Request", requester: "David Kim", priority: "low", submitted: "2d ago", status: "pending" },
  { id: "REV-005", asset: "Vega-Vision", type: "Compliance Review", requester: "Eva Johansson", priority: "high", submitted: "3d ago", status: "escalated" },
];

const recentActions = [
  { action: "Approved Deployment", asset: "Sage-Analytics", reviewer: "Admin", time: "1h ago" },
  { action: "Rejected Exception", asset: "Luna-Chatbot", reviewer: "Admin", time: "3h ago" },
  { action: "Requested Changes", asset: "Aether-LLM", reviewer: "Alice Chen", time: "5h ago" },
  { action: "Escalated Review", asset: "Pulse-Search", reviewer: "Admin", time: "1d ago" },
];

export default function HumanOversightPage() {
  return (
    <AppPage title="Human Oversight" subtitle="Human-in-the-loop approval workflows and control mechanisms">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Pending Reviews</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">4</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Escalated</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">1</p><p className="text-xs text-red-500 mt-1">Requires immediate attention</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Approval Rate</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">87%</p><p className="text-xs text-emerald-500 mt-1">+3% this week</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Avg Review Time</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">4.2h</p><p className="text-xs text-amber-500 mt-1">Target: 2h</p></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Pending Approvals</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingItems.map((item) => (
                <div key={item.id} className="flex items-start justify-between p-3 rounded-lg bg-muted/50">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{item.asset}</span>
                      <Badge variant={item.priority === "critical" ? "destructive" : item.priority === "high" ? "default" : "secondary"} className="text-[10px]">{item.priority}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.type} by {item.requester}</p>
                    <p className="text-[10px] text-muted-foreground">{item.submitted}</p>
                  </div>
                  <Badge variant={item.status === "escalated" ? "destructive" : "info"}>{item.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Recent Actions</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActions.map((action, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${action.action.startsWith("Approved") ? "bg-emerald-500" : action.action.startsWith("Rejected") ? "bg-red-500" : "bg-amber-500"}`} />
                    <div>
                      <p className="text-sm font-medium">{action.action}</p>
                      <p className="text-xs text-muted-foreground">{action.asset}</p>
                    </div>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    <p>{action.reviewer}</p>
                    <p>{action.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppPage>
  );
}
