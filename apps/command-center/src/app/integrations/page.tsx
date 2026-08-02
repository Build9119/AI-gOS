"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { integrations as integApi, Integration } from "@/lib/api";
import { RefreshCw, Plug, Unplug, Settings, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const providerMeta: Record<string, { color: string; label: string }> = {
  microsoft: { color: "#00a4ef", label: "Microsoft" },
  google: { color: "#4285f4", label: "Google" },
  amazon: { color: "#ff9900", label: "AWS" },
  slack: { color: "#4a154b", label: "Slack" },
  github: { color: "#6e5494", label: "GitHub" },
  okta: { color: "#007dc1", label: "Okta" },
};

export default function IntegrationsPage() {
  const [items, setItems] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    integApi.list().then(r => setItems(r.integrations || [])).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const act = async (id: string, action: "connect" | "disconnect" | "sync") => {
    setBusy(id);
    try {
      if (action === "connect") await integApi.connect(id);
      else if (action === "disconnect") await integApi.disconnect(id);
      else await integApi.sync(id);
      load();
    } catch {}
    setBusy(null);
  };

  const connectedCount = items.filter(i => i.status === "connected").length;

  return (
    <AppPage title="Integrations" subtitle="Connect your AI ecosystem — Microsoft 365, Google Workspace, Azure, AWS, Slack, GitHub, and Okta">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Total Integrations</p><p className="text-2xl font-bold text-foreground mt-1">{items.length || 7}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Connected</p><p className="text-2xl font-bold text-emerald-500 mt-1">{connectedCount}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Assets Discovered</p><p className="text-2xl font-bold text-electric mt-1">{items.reduce((s, i) => s + (i.assets_found || 0), 0)}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Sync Health</p><p className="text-2xl font-bold text-neon-purple mt-1">{items.filter(i => i.health === "healthy").length}/{items.length || 7}</p></CardContent></Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((i) => {
          const meta = providerMeta[i.provider] || { color: "#00d4ff", label: i.provider };
          return (
            <Card key={i.id} className="hover:border-electric/15 transition-all">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-sm font-bold"
                      style={{ background: meta.color }}>
                      {meta.label.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{i.name}</h3>
                      <p className="text-[10px] text-muted-foreground capitalize">{i.category} · {meta.label}</p>
                    </div>
                  </div>
                  <Badge variant={i.status === "connected" ? "success" : i.status === "error" ? "destructive" : "secondary"}>
                    {i.status}
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground mb-3">{i.description}</p>

                <div className="space-y-1.5 text-[11px] text-muted-foreground mb-4">
                  <div className="flex items-center justify-between">
                    <span>Assets found</span><span className="font-medium text-foreground">{i.assets_found || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Health</span>
                    <span className={`flex items-center gap-1 ${i.health === "healthy" ? "text-emerald-500" : "text-amber-400"}`}>
                      {i.health === "healthy" ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />} {i.health}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Last sync</span>
                    <span>{i.last_sync ? new Date(i.last_sync).toLocaleString() : "Never"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Configuration</span>
                    <span className={i.config_complete ? "text-emerald-500" : "text-amber-400"}>
                      {i.config_complete ? "Complete" : "Incomplete"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button size="sm" className="flex-1 gap-1.5" disabled={busy === i.id}
                    onClick={() => act(i.id, i.status === "connected" ? "disconnect" : "connect")}>
                    {busy === i.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : i.status === "connected" ? <Unplug className="w-3.5 h-3.5" /> : <Plug className="w-3.5 h-3.5" />}
                    {i.status === "connected" ? "Disconnect" : "Connect"}
                  </Button>
                  <Button size="sm" variant="outline" className="gap-1.5" disabled={busy === i.id || i.status !== "connected"}
                    onClick={() => act(i.id, "sync")}>
                    {busy === i.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                    Sync
                  </Button>
                  <Button size="sm" variant="outline" className="px-2.5" disabled={busy === i.id}
                    onClick={() => act(i.id, "connect")}>
                    <Settings className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {items.length === 0 && !loading && (
        <Card><CardContent className="p-8 text-center text-sm text-muted-foreground">
          No integrations configured. The connector-hub service may be offline.
        </CardContent></Card>
      )}
    </AppPage>
  );
}
