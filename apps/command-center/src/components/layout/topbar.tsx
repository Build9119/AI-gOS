"use client";

import { useTheme } from "@/hooks/use-theme";
import { useApiHealth } from "@/hooks/use-api-health";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Bell, Search, Server } from "lucide-react";
import Link from "next/link";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export function Topbar({ title, subtitle }: TopbarProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const { connected, checking } = useApiHealth();

  return (
    <header className="sticky top-0 z-30 glass border-b border-border/50">
      <div className="flex items-center justify-between h-16 px-6">
        <div>
          <h1 className="text-lg font-semibold text-foreground">{title}</h1>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <Button variant="outline" size="sm" className="gap-2 text-muted-foreground hidden sm:flex">
            <Search className="w-4 h-4" />
            <span>Search governance...</span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-muted border border-border font-mono">⌘K</kbd>
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping-slow" />
          </Button>

          {/* Backend Status */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground border border-border/50 rounded-lg px-2.5 py-1.5">
            <Server className="w-3 h-3" />
            <span className={`w-1.5 h-1.5 rounded-full ${checking ? "bg-gray-400" : connected ? "bg-emerald-500" : "bg-red-500"} ${connected ? "animate-pulse" : ""}`} />
            <span className="hidden xl:inline">{checking ? "Connecting..." : connected ? "Backend Connected" : "Disconnected"}</span>
          </div>

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme} title={resolvedTheme === "dark" ? "Light mode" : "Dark mode"}>
            {resolvedTheme === "dark" ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>

          {/* AI Copilot */}
          <Link href="/copilot">
            <Button variant="gradient" size="sm" className="gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              AI Copilot
            </Button>
          </Link>

          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center text-white text-xs font-bold cursor-pointer">
            EX
          </div>
        </div>
      </div>
    </header>
  );
}
