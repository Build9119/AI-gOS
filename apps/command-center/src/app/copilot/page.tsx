"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, Sparkles } from "lucide-react";

const suggestions = [
  "What's my current risk posture?",
  "Show compliance status",
  "List all AI assets",
  "Generate governance report",
  "Any security incidents?",
];

const apiResponses: Record<string, string> = {
  risk: "Based on current analysis, your enterprise AI risk score is **72/100** — a **stable** trend. Key areas to address: Data privacy, Model bias, Shadow AI. I recommend scheduling a governance review.",
  compliance: "Your compliance posture shows **5/9** frameworks fully compliant. **EU AI Act** needs attention (58%). Would you like me to generate an action plan?",
  asset: "You have **24** AI assets across **7** departments. **12** are active, **7** shadow AI instances detected. The highest-risk asset is **Atlas-GPT**.",
  optimize: "Here are your top optimization opportunities:\n\n• **GPU Rightsizing** — Potential savings of **$12,500/mo** by right-sizing GPU allocations\n• **Model Distillation** — Replace full-size models with distilled variants to save **$8,200/mo**\n• **Prompt Optimization** — Reduce token costs by **$5,400/mo** with shorter prompts\n• **Cache Strategy** — Semantic caching can save **$4,100/mo** on repeated queries\n\nWould you like me to implement any of these optimizations?",
  cost: "Your **monthly AI spend** is **$164K** across 7 departments. Budget utilization is at **78%**.\n\n**By Department:**\n• Engineering: $42.5K (85% of budget)\n• Finance: $31.5K (90% of budget)\n• Product: $28.7K (82% of budget)\n• Operations: $22.3K (74% of budget)\n• Marketing: $18.2K (73% of budget)\n• Legal: $12.1K (81% of budget)\n• HR: $8.9K (74% of budget)\n\n**Savings realized this month: $37.8K.** Potential additional savings of $33.6K identified.",
  default: "I'm analyzing your AI governance posture. Here's what I can help with:\n\n• **Risk Assessment** — Get real-time risk scores and mitigation recommendations\n• **Compliance Status** — View your compliance posture across all frameworks\n• **Asset Discovery** — Explore your AI asset inventory\n• **Policy Management** — Review and enforce governance policies\n• **Cost Analysis** — Track AI spend and identify savings\n• **Optimization** — Find opportunities to reduce costs and improve performance\n\nWhat would you like to explore?",
};

function Markdown({ text }: { text: string }) {
  const html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-electric">$1</strong>')
    .replace(/\n• /g, '<br/>• ')
    .replace(/\n/g, '<br/>');
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function CopilotPage() {
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([
    { role: "assistant", content: apiResponses.default },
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

    const lower = text.toLowerCase();
    let response = apiResponses.default;
    if (lower.includes("risk")) response = apiResponses.risk;
    else if (lower.includes("compliance")) response = apiResponses.compliance;
    else if (lower.includes("asset") || lower.includes("inventory")) response = apiResponses.asset;
    else if (lower.includes("optimize") || lower.includes("optimization") || lower.includes("performance")) response = apiResponses.optimize;
    else if (lower.includes("cost") || lower.includes("spend") || lower.includes("budget") || lower.includes("savings")) response = apiResponses.cost;

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: "assistant", content: response }]);
    }, 1000);
  };

  return (
    <AppPage title="AI Governance Copilot" subtitle="Your intelligent governance assistant">
      <Card className="flex flex-col h-[calc(100vh-12rem)]">
        <div ref={containerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex items-start gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
              {msg.role === "assistant" && (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              <div className={`max-w-[75%] p-4 ${msg.role === "user"
                ? "bg-gradient-to-r from-electric/15 to-neon-purple/10 border border-electric/15 rounded-2xl rounded-br-sm"
                : "glass border border-border/50 rounded-2xl rounded-bl-sm"
                }`}>
                <p className="text-[10px] text-muted-foreground mb-1">{msg.role === "user" ? "You" : "AI Copilot"}</p>
                <div className="text-sm text-foreground/80 leading-relaxed">
                  <Markdown text={msg.content} />
                </div>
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
              placeholder="Ask about governance, risks, compliance..."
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
