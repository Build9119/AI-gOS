"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  LayoutDashboard, Shield, AlertTriangle, ClipboardCheck, FileCheck,
  Lock, BadgeCheck, Key, Flame, ShieldAlert, FileScan,
  Search, Database, BookOpen, ShoppingCart,
  DollarSign, Activity, BarChart3, Workflow,
  Bot, MessageSquare, Cpu, Route, Clock, Radio,
  PieChart, TrendingUp, Award, Sparkles,
  Blocks, Box, Library, Puzzle,
  ChevronDown, ChevronRight, MessageSquareText, RefreshCw, Eye,
} from "lucide-react";

interface NavSection {
  title: string;
  items: { id: string; label: string; url: string; icon: React.ElementType }[];
}

const navSections: NavSection[] = [
  {
    title: "AI-GOS Core",
    items: [
      { id: "dashboard", label: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
      { id: "discovery", label: "Discovery", url: "/discovery", icon: Search },
      { id: "inventory", label: "Inventory", url: "/inventory", icon: Database },
      { id: "registry", label: "Registry", url: "/registry", icon: BookOpen },
      { id: "policies", label: "Policy Engine", url: "/policies", icon: FileCheck },
      { id: "identity", label: "Identity & Access", url: "/identity", icon: Key },
    ],
  },
  {
    title: "AI-GOS Governance",
    items: [
      { id: "governance", label: "Governance", url: "/governance", icon: Shield },
      { id: "lifecycle", label: "Lifecycle", url: "/lifecycle", icon: RefreshCw },
      { id: "compliance", label: "Compliance", url: "/compliance", icon: ClipboardCheck },
      { id: "risks", label: "Risk Center", url: "/risks", icon: AlertTriangle },
      { id: "audit", label: "Audit Center", url: "/audit", icon: BookOpen },
      { id: "human-oversight", label: "Human Oversight", url: "/human-oversight", icon: Eye },
    ],
  },
  {
    title: "AI-GOS Security",
    items: [
      { id: "security", label: "Security Center", url: "/security", icon: Lock },
      { id: "firewall", label: "AI Firewall", url: "/firewall", icon: Flame },
      { id: "prompt-shield", label: "Prompt Shield", url: "/prompt-shield", icon: ShieldAlert },
      { id: "dlp", label: "Data Loss Prevention", url: "/dlp", icon: FileScan },
      { id: "trust", label: "Trust Center", url: "/trust", icon: BadgeCheck },
    ],
  },
  {
    title: "AI-GOS Orchestrator",
    items: [
      { id: "agents", label: "Agent Mesh", url: "/agents", icon: Bot },
      { id: "workflows", label: "Workflow Designer", url: "/workflows", icon: Workflow },
      { id: "model-router", label: "Model Router", url: "/model-router", icon: Route },
      { id: "task-automation", label: "Task Automation", url: "/task-automation", icon: Clock },
      { id: "events", label: "Event Engine", url: "/events", icon: Radio },
    ],
  },
  {
    title: "AI-GOS Intelligence",
    items: [
      { id: "analytics", label: "AI Analytics", url: "/analytics", icon: PieChart },
      { id: "cost", label: "Cost Optimization", url: "/cost", icon: DollarSign },
      { id: "optimize", label: "Performance", url: "/optimize", icon: BarChart3 },
      { id: "quality", label: "Quality Eval", url: "/quality", icon: Award },
      { id: "roi", label: "ROI Dashboards", url: "/roi", icon: TrendingUp },
      { id: "observability", label: "Observability", url: "/observability", icon: Activity },
    ],
  },
  {
    title: "AI-GOS Marketplace",
    items: [
      { id: "agent-catalog", label: "Agent Catalog", url: "/agent-catalog", icon: Blocks },
      { id: "model-catalog", label: "Model Catalog", url: "/model-catalog", icon: Box },
      { id: "prompts", label: "Prompt Library", url: "/prompts", icon: MessageSquare },
      { id: "marketplace", label: "Integration Hub", url: "/marketplace", icon: Puzzle },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(true);
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());

  const toggleSection = (title: string) => {
    setCollapsedSections(prev => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  const isActive = (url: string) => pathname === url;

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full z-40 transition-all duration-300 ease-in-out hidden lg:block",
        expanded ? "w-64" : "w-20"
      )}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="relative h-full glass-strong flex flex-col">
        <div className="flex items-center h-16 px-4 border-b border-border/50">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-electric/30 to-neon-purple/30 blur-sm -z-10" />
            </div>
            {expanded && (
              <div className="overflow-hidden transition-all duration-200">
                <p className="text-sm font-semibold text-foreground whitespace-nowrap">AI-GOS</p>
                <p className="text-[10px] text-muted-foreground whitespace-nowrap">Enterprise AI OS</p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 py-3 px-3 overflow-y-auto space-y-1">
          {navSections.map((section) => {
            const sectionActive = section.items.some(i => isActive(i.url));
            const isCollapsed = collapsedSections.has(section.title);

            return (
              <div key={section.title}>
                {expanded && (
                  <button
                    onClick={() => toggleSection(section.title)}
                    className={cn(
                      "flex items-center justify-between w-full px-3 py-1.5 text-[10px] uppercase tracking-widest font-semibold transition-colors",
                      sectionActive ? "text-electric" : "text-muted-foreground/60 hover:text-foreground/80"
                    )}
                  >
                    {section.title}
                    {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>
                )}
                {(!isCollapsed || !expanded) && section.items.map(({ id, label, url, icon: Icon }) => {
                  const active = isActive(url);
                  return (
                    <Link
                      key={id}
                      href={url}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group relative",
                        active
                          ? "bg-electric/10 text-electric shadow-glow-electric"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                      )}
                    >
                      <div className="relative flex-shrink-0">
                        <Icon className="w-4 h-4" />
                        {active && <span className="absolute -inset-1 bg-electric/20 rounded-full blur-sm" />}
                      </div>
                      {expanded && (
                        <span className="text-xs font-medium whitespace-nowrap">{label}</span>
                      )}
                      {active && expanded && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
                      )}
                      {!expanded && (
                        <div className="absolute left-full ml-2 px-2.5 py-1.5 bg-card text-foreground text-xs rounded-lg border border-border/50 backdrop-blur-xl shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                          {label}
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            );
          })}

          <div className="pt-3 mt-3 border-t border-border/50">
            <Link
              href="/copilot"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                pathname === "/copilot"
                  ? "bg-neon-purple/10 text-neon-purple shadow-glow-purple"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              )}
            >
              <MessageSquareText className="w-5 h-5" />
              {expanded && <span className="text-sm font-medium whitespace-nowrap">AI Copilot</span>}
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-border/50">
          <div className="flex items-center gap-3 px-2">
            <div className="relative flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center text-white text-xs font-bold">
                EX
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-card" />
            </div>
            {expanded && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">Executive</p>
                <p className="text-xs text-muted-foreground truncate">Admin</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
