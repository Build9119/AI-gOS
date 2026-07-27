"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Bot, BarChart3, Search, Lock, ClipboardCheck } from "lucide-react";
import { useEffect, useRef } from "react";

const features = [
  { title: "AI Discovery", desc: "Automatically discover every AI system across your enterprise", icon: Search, color: "#00d4ff" },
  { title: "Agent Governance", desc: "Visual network of AI agents, tools, memory, and approval workflows", icon: Bot, color: "#7c3aed" },
  { title: "Policy Engine", desc: "Automated policy enforcement with visual compliance pipelines", icon: Shield, color: "#10b981" },
  { title: "Risk Center", desc: "Immersive risk visualization with live anomaly detection", icon: BarChart3, color: "#f59e0b" },
  { title: "Compliance Hub", desc: "Multi-framework compliance tracking with audit trails", icon: ClipboardCheck, color: "#00d4ff" },
  { title: "AI Security", desc: "Real-time threat detection for prompt injection and data leakage", icon: Lock, color: "#ef4444" },
];

export default function LandingPage() {
  const globeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple particle animation
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 pointer-events-none z-[1]";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    globeRef.current?.appendChild(canvas);

    const ctx = canvas.getContext("2d")!;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; r: number; a: number }> = [];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        a: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${p.a})`;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x, dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.04 * (1 - dist / 120)})`;
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(draw);
    }
    draw();

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero background */}
      <div className="hero-gradient absolute inset-0 pointer-events-none" />

      {/* Particles */}
      <div ref={globeRef} className="absolute inset-0 z-0" />

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-electric/30 to-neon-purple/30 blur-sm -z-10 animate-pulse-slow" />
          </div>
          <div>
            <span className="text-lg font-bold text-foreground">AI-GOS</span>
            <span className="text-[10px] block text-muted-foreground tracking-wider uppercase">Governance OS</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
            Dashboard
          </Link>
          <Link href="/dashboard">
            <Button variant="gradient" size="lg" className="gap-2">
              Launch Platform <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-[15%] w-3 h-3 bg-electric rounded-full animate-float shadow-glow-electric" />
          <div className="absolute top-1/3 right-[20%] w-2 h-2 bg-neon-purple rounded-full animate-float-delayed shadow-glow-purple" />
          <div className="absolute bottom-1/3 left-[25%] w-4 h-4 bg-emerald-500 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric/10 border border-electric/20 text-electric text-xs font-medium mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-electric" />
            </span>
            v1.0 — World's First AI Governance Operating System
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6">
            Govern Every<br />
            <span className="gradient-text">AI. Everywhere.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            The world's first comprehensive AI governance platform. Monitor, govern,
            and control every AI system across your enterprise from a single command center.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button variant="gradient" size="lg" className="gap-2 text-lg px-8 py-6">
                Enter Command Center <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                Explore Features
              </Button>
            </Link>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto">
            {[
              ["Enterprise AI Trust Score", "94%", "text-electric"],
              ["Active AI Assets", "1,247", "text-emerald-500"],
              ["Compliance Rate", "87%", "text-neon-purple"],
              ["Threats Blocked", "12.5K", "text-amber-400"],
            ].map(([label, value, color], i) => (
              <div key={i} className="rounded-2xl p-4 glass border border-border/50 backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
                <p className={`text-2xl md:text-3xl font-bold ${color}`}>{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-electric font-medium">Enterprise-Grade Governance</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Everything You Need to <span className="gradient-text">Govern AI</span></h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Complete visibility and control over your AI ecosystem.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="glass rounded-2xl p-6 group cursor-pointer hover:border-electric/20 transition-all duration-500 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110" style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}>
                    <Icon className="w-6 h-6" style={{ color: f.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium" style={{ color: f.color }}>
                    <span>Explore</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 py-20 px-4 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              ["100%", "AI Visibility", "gradient-text"],
              ["24/7", "Governance Monitoring", "text-electric"],
              ["99.9%", "Threat Detection Rate", "text-neon-purple"],
              ["50+", "Compliance Frameworks", "text-emerald-500"],
            ].map(([value, label, color], i) => (
              <div key={i}>
                <p className={`text-4xl md:text-5xl font-black ${color}`}>{value}</p>
                <p className="text-sm text-muted-foreground mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center text-white text-xs font-bold">G</div>
            AI-GOS v1.0 — AI Governance Operating System
          </div>
          <div className="text-sm text-muted-foreground">
            © 2026 AI-GOS
          </div>
        </div>
      </footer>

      <style jsx>{`
        .hero-gradient {
          background: radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0, 212, 255, 0.08) 0%, transparent 70%),
                      radial-gradient(ellipse 60% 50% at 30% 60%, rgba(124, 58, 237, 0.06) 0%, transparent 60%);
        }
      `}</style>
    </div>
  );
}
