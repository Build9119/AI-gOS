"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, Sparkles, Download, FileText, TrendingUp } from "lucide-react";
import { inventory, CopilotResponse } from "@/lib/api";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area,
} from "recharts";

const suggestions = [
  "Show me every high-risk AI model in Finance",
  "Generate an ISO 42001 audit report",
  "What's my current risk posture?",
  "Show compliance status",
  "What is my AI spend and ROI?",
  "List all AI assets",
];

function Markdown({ text }: { text: string }) {
  const html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-electric">$1</strong>')
    .replace(/\n• /g, '<br/>• ')
    .replace(/\n/g, '<br/>');
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function ResultTable({ resp }: { resp: CopilotResponse }) {
  if (!resp.rows?.length || !resp.columns?.length) return null;
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-border/50">
      <table className="w-full text-xs">
        <thead>
          <tr className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50 bg-accent/30">
            {resp.columns.map((c) => <th key={c} className="text-left py-2 px-3 font-medium whitespace-nowrap">{c.replace(/_/g, " ")}</th>)}
          </tr>
        </thead>
        <tbody>
          {resp.rows.map((row, i) => (
            <tr key={i} className="border-b border-border/30 last:border-0 hover:bg-accent/20 transition-colors">
              {resp.columns!.map((c) => (
                <td key={c} className="py-2 px-3 whitespace-nowrap text-muted-foreground">
                  {typeof row[c] === "number" && c.includes("risk") ? (
                    <span className={Number(row[c]) >= 70 ? "text-red-400 font-medium" : Number(row[c]) >= 50 ? "text-amber-400" : "text-emerald-500"}>
                      {Number(row[c]).toFixed(0)}
                    </span>
                  ) : String(row[c])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ResultChart({ resp }: { resp: CopilotResponse }) {
  if (!resp.chart_type || !resp.rows?.length) return null;
  if (resp.chart_type === "bar") {
    const data = resp.rows.map((r) => ({ name: String(r[resp.columns?.[0] || "asset"]), value: Number(r.risk_score ?? r.count ?? 0) }));
    return (
      <div className="mt-3 h-44">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} interval={0} angle={-20} textAnchor="end" height={40} />
            <YAxis tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
            <Tooltip />
            <Bar dataKey="value" radius={[4,4,0,0]} fill="#ef4444" fillOpacity={0.75} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
  if (resp.chart_type === "area") {
    const data = resp.rows.map((r) => ({ name: String(r[resp.columns?.[0] || "month"]), value: Number(String(r[resp.columns?.[1] || "spend"]).replace(/[$,]/g, "")) }));
    return (
      <div className="mt-3 h-44">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs><linearGradient id="copilotArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00d4ff" stopOpacity={0.3} /></linearGradient></defs>
            <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
            <Tooltip />
            <Area type="monotone" dataKey="value" stroke="#00d4ff" fill="url(#copilotArea)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }
  return null;
}

function AuditReport({ resp }: { resp: CopilotResponse }) {
  if (!resp.report) return null;
  const download = () => {
    const blob = new Blob([resp.report!], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(resp.data?.framework || "audit")}-report.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between mb-2">
        <Badge variant="purple" className="gap-1"><FileText className="w-3 h-3" /> Audit Report</Badge>
        <button onClick={download} className="flex items-center gap-1 text-[11px] text-electric hover:underline">
          <Download className="w-3 h-3" /> Download .txt
        </button>
      </div>
      <pre className="text-[11px] leading-relaxed text-foreground/80 bg-accent/20 border border-border/50 rounded-xl p-4 overflow-x-auto whitespace-pre-wrap max-h-80 overflow-y-auto">
        {resp.report}
      </pre>
    </div>
  );
}

export default function CopilotPage() {
  const [messages, setMessages] = useState<Array<{ role: string; content: string; resp?: CopilotResponse }>>([
    { role: "assistant", content: "I'm your AI governance control plane. Ask me to analyze risk, generate audit reports, or drill into any part of your AI estate.\n\nTry: \"Show me every high-risk AI model in Finance\" or \"Generate an ISO 42001 audit report\"." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) containerRef.current.scrollTop = containerRef.current.scrollHeight;
  }, [messages, isTyping]);

  const sendMessage = async (msg?: string) => {
    const text = msg || input;
    if (!text.trim() || isTyping) return;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: text }]);
    setIsTyping(true);
    try {
      const resp = await inventory.copilot(text);
      setMessages(prev => [...prev, { role: "assistant", content: resp.summary || resp.report || "Done.", resp }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "I couldn't reach the governance engine. The inventory service may be offline." }]);
    }
    setIsTyping(false);
  };

  return (
    <AppPage title="AI Governance Copilot" subtitle="Your natural-language control plane for AI governance">
      <Card className="flex flex-col h-[calc(100vh-12rem)]">
        <div ref={containerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex items-start gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
              {msg.role === "assistant" && (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              <div className={`max-w-[85%] p-4 ${msg.role === "user"
                ? "bg-gradient-to-r from-electric/15 to-neon-purple/10 border border-electric/15 rounded-2xl rounded-br-sm"
                : "glass border border-border/50 rounded-2xl rounded-bl-sm"
                }`}>
                <p className="text-[10px] text-muted-foreground mb-1">{msg.role === "user" ? "You" : "AI Copilot"}</p>
                <div className="text-sm text-foreground/80 leading-relaxed">
                  <Markdown text={msg.content} />
                </div>
                {msg.resp && (
                  <>
                    <ResultTable resp={msg.resp} />
                    <ResultChart resp={msg.resp} />
                    <AuditReport resp={msg.resp} />
                    {msg.resp.follow_up?.length ? (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {msg.resp.follow_up.map((s) => (
                          <button key={s} onClick={() => sendMessage(s)}
                            className="px-2.5 py-1 rounded-full text-[10px] border border-border/50 text-muted-foreground hover:text-electric hover:border-electric/30 transition-all">
                            {s}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </>
                )}
              </div>
              {msg.role === "user" && (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">EX</span>
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="glass border border-border/50 rounded-2xl rounded-bl-sm p-4">
                <div className="flex gap-1.5">
                  {[0, 1, 2].map(i => <span key={i} className="w-2 h-2 rounded-full bg-electric animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Suggestions */}
        {messages.length <= 2 && (
          <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
            {suggestions.map((s) => (
              <button key={s} onClick={() => sendMessage(s)}
                className="px-3 py-1.5 rounded-full text-xs border border-border/50 text-muted-foreground hover:text-electric hover:border-electric/30 hover:bg-electric/5 transition-all whitespace-nowrap">
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="p-4 pt-2 border-t border-border/50">
          <div className="flex items-center gap-3 rounded-2xl border border-border/50 bg-accent/20 p-2 focus-within:border-electric/30 focus-within:bg-accent/30 transition-all">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Ask about governance, risks, compliance, or generate a report..."
              className="flex-1 bg-transparent text-sm text-foreground placeholder-muted-foreground px-3 py-2 focus:outline-none"
              disabled={isTyping}
            />
            <button onClick={() => sendMessage()} disabled={!input.trim() || isTyping}
              className="p-2.5 rounded-xl bg-gradient-to-r from-electric to-neon-purple text-white disabled:opacity-30 transition-all hover:shadow-glow-electric">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Card>
    </AppPage>
  );
}
