"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, UserCheck, UserX, Key, Shield, Settings, Globe, Lock } from "lucide-react";
import { useState, useEffect } from "react";
import { data } from "@/lib/api";

const users = [
  { id: "USR-001", name: "Alice Chen", role: "Admin", dept: "Engineering", status: "active", mfa: true, lastActive: "2 min ago" },
  { id: "USR-002", name: "Bob Martinez", role: "Editor", dept: "Data Science", status: "active", mfa: true, lastActive: "5 min ago" },
  { id: "USR-003", name: "Carol Davis", role: "Viewer", dept: "Legal", status: "active", mfa: false, lastActive: "1 hr ago" },
  { id: "USR-004", name: "David Kim", role: "Admin", dept: "Security", status: "active", mfa: true, lastActive: "3 min ago" },
  { id: "USR-005", name: "Eve Thompson", role: "Editor", dept: "Marketing", status: "suspended", mfa: true, lastActive: "2 days ago" },
  { id: "USR-006", name: "Frank Williams", role: "Viewer", dept: "Finance", status: "active", mfa: false, lastActive: "30 min ago" },
  { id: "USR-007", name: "Grace Liu", role: "Editor", dept: "Operations", status: "active", mfa: true, lastActive: "12 min ago" },
  { id: "USR-008", name: "Henry Nguyen", role: "Viewer", dept: "HR", status: "inactive", mfa: false, lastActive: "2 weeks ago" },
];

const roles = [
  { name: "Admin", users: 3, permissions: 24, description: "Full system access and configuration" },
  { name: "Editor", users: 8, permissions: 16, description: "Create and modify AI assets" },
  { name: "Viewer", users: 14, permissions: 8, description: "Read-only access to dashboards" },
  { name: "Auditor", users: 4, permissions: 12, description: "View audit logs and reports" },
  { name: "Compliance", users: 2, permissions: 18, description: "Manage policies and attestations" },
];

const ssoConnections = [
  { provider: "Okta", status: "connected", users: 28, lastSync: "1 min ago" },
  { provider: "Azure AD", status: "connected", users: 15, lastSync: "5 min ago" },
  { provider: "Google Workspace", status: "connected", users: 42, lastSync: "3 min ago" },
  { provider: "OneLogin", status: "disconnected", users: 0, lastSync: "N/A" },
];

export default function IdentityPage() {
  const activeUsers = users.filter((u) => u.status === "active").length;
  const suspendedUsers = users.filter((u) => u.status === "suspended" || u.status === "inactive").length;
  const mfaEnabled = users.filter((u) => u.mfa).length;
  const totalRoles = roles.length;

  return (
    <AppPage title="Identity Management" subtitle="Users, roles, SSO connections, and access policies">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><Users className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Active Users</p><p className="text-xl font-bold text-foreground">{activeUsers}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><UserX className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Suspended / Inactive</p><p className="text-xl font-bold text-amber-400">{suspendedUsers}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><Shield className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">MFA Enabled</p><p className="text-xl font-bold text-emerald-500">{mfaEnabled}/{users.length}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center"><Key className="w-5 h-5 text-neon-purple" /></div>
          <div><p className="text-xs text-muted-foreground">SSO Connections</p><p className="text-xl font-bold text-neon-purple">{ssoConnections.filter((s) => s.status === "connected").length}/4</p></div>
        </CardContent></Card>
      </div>

      {/* Users Table + Roles */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Users</CardTitle></CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                    {["Name", "Role", "Department", "Status", "MFA", "Last Active"].map((h) => (
                      <th key={h} className="text-left py-2 pr-4 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-border/30 hover:bg-accent/20 transition-colors">
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center text-white text-[10px] font-bold">
                            {u.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <span className="text-foreground font-medium">{u.name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 pr-4"><Badge variant={u.role === "Admin" ? "purple" : u.role === "Editor" ? "info" : "secondary"}>{u.role}</Badge></td>
                      <td className="py-2.5 pr-4 text-muted-foreground">{u.dept}</td>
                      <td className="py-2.5 pr-4"><Badge variant={u.status === "active" ? "success" : u.status === "suspended" ? "destructive" : "secondary"}>{u.status}</Badge></td>
                      <td className="py-2.5 pr-4">{u.mfa ? <CheckCircleIcon /> : <XCircleIcon />}</td>
                      <td className="py-2.5 pr-4 text-muted-foreground text-[10px]">{u.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Role Summary</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {roles.map((r) => (
                  <div key={r.name} className="flex items-center justify-between p-2 rounded-lg bg-accent/20">
                    <div>
                      <p className="text-sm font-medium text-foreground">{r.name}</p>
                      <p className="text-[10px] text-muted-foreground">{r.users} users - {r.permissions} perms</p>
                    </div>
                    <Badge variant="secondary">{r.users}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>SSO Connections</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {ssoConnections.map((s) => (
                  <div key={s.provider} className="p-2.5 rounded-xl bg-accent/30 border border-border/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">{s.provider}</span>
                    </div>
                    <Badge variant={s.status === "connected" ? "success" : "destructive"}>{s.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppPage>
  );
}

function CheckCircleIcon() {
  return (
    <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function XCircleIcon() {
  return (
    <svg className="w-4 h-4 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}
