"use client";

import { AppPage } from "@/components/layout/app-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Download, Star, Users, ArrowUpRight, Bot, Brain, FileText, Search, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { data } from "@/lib/api";

const marketplaceItems = [
  { id: "MKT-001", name: "Sales Predictor Pro", type: "Agent", category: "Sales", installs: 1240, rating: 4.8, price: "Free", publisher: "AI-GOS Labs", verified: true, description: "Predict sales trends with ML-powered forecasting" },
  { id: "MKT-002", name: "Code Review Assistant", type: "Agent", category: "Engineering", installs: 890, rating: 4.6, price: "$99/mo", publisher: "DevAI Inc.", verified: true, description: "Automated code review and quality analysis" },
  { id: "MKT-003", name: "GPT-4o Turbo", type: "Model", category: "LLM", installs: 3200, rating: 4.9, price: "Usage-based", publisher: "OpenAI", verified: true, description: "Latest GPT-4o optimized for low latency" },
  { id: "MKT-004", name: "Fraud Detection Suite", type: "Model", category: "Finance", installs: 567, rating: 4.5, price: "$499/mo", publisher: "SecureAI", verified: true, description: "Real-time fraud detection using ensemble models" },
  { id: "MKT-005", name: "Customer Support Bot", type: "Agent", category: "Support", installs: 2100, rating: 4.3, price: "$49/mo", publisher: "SupportGenie", verified: false, description: "AI-powered customer support automation" },
  { id: "MKT-006", name: "Content Generator Pro", type: "Prompt", category: "Marketing", installs: 3400, rating: 4.7, price: "$29/mo", publisher: "ContentAI", verified: true, description: "100+ templates for marketing content generation" },
  { id: "MKT-007", name: "Compliance Checker", type: "Prompt", category: "Legal", installs: 780, rating: 4.4, price: "Free", publisher: "AI-GOS Labs", verified: true, description: "AI governance compliance check prompts" },
  { id: "MKT-008", name: "Data Analyzer (RAG)", type: "Model", category: "Data", installs: 1450, rating: 4.8, price: "$199/mo", publisher: "DataMind", verified: true, description: "RAG-powered data analysis and visualization" },
  { id: "MKT-009", name: "HR Screening Agent", type: "Agent", category: "HR", installs: 430, rating: 4.2, price: "$149/mo", publisher: "HireAI", verified: false, description: "Automated candidate screening and matching" },
  { id: "MKT-010", name: "Sentiment Analyzer", type: "Model", category: "Analytics", installs: 980, rating: 4.6, price: "$79/mo", publisher: "SentimentIQ", verified: true, description: "Multi-language sentiment analysis model" },
];

export default function MarketplacePage() {
  const totalInstalls = marketplaceItems.reduce((s, i) => s + i.installs, 0);
  const verifiedItems = marketplaceItems.filter((i) => i.verified).length;
  const avgRating = (marketplaceItems.reduce((s, i) => s + i.rating, 0) / marketplaceItems.length).toFixed(1);

  return (
    <AppPage title="AI Marketplace" subtitle="Discover and install AI agents, models, and prompts">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-electric/10 border border-electric/20 flex items-center justify-center"><ShoppingBag className="w-5 h-5 text-electric" /></div>
          <div><p className="text-xs text-muted-foreground">Total Items</p><p className="text-xl font-bold text-foreground">{marketplaceItems.length}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><Download className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Total Installs</p><p className="text-xl font-bold text-emerald-500">{totalInstalls.toLocaleString()}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"><Star className="w-5 h-5 text-amber-400" /></div>
          <div><p className="text-xs text-muted-foreground">Avg Rating</p><p className="text-xl font-bold text-amber-400">{avgRating}</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><Users className="w-5 h-5 text-emerald-500" /></div>
          <div><p className="text-xs text-muted-foreground">Verified Publishers</p><p className="text-xl font-bold text-foreground">{verifiedItems}/{marketplaceItems.length}</p></div>
        </CardContent></Card>
      </div>

      {/* Marketplace Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {marketplaceItems.map((item) => (
          <Card key={item.id} className="hover:-translate-y-1 transition-all duration-300">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center">
                    {item.type === "Agent" ? <Bot className="w-4 h-4 text-white" /> :
                     item.type === "Model" ? <Brain className="w-4 h-4 text-white" /> :
                     <FileText className="w-4 h-4 text-white" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-medium text-foreground">{item.name}</span>
                      {item.verified && <Sparkles className="w-3 h-3 text-electric" />}
                    </div>
                    <span className="text-[10px] text-muted-foreground">{item.publisher}</span>
                  </div>
                </div>
                <Badge variant={
                  item.type === "Agent" ? "purple" :
                  item.type === "Model" ? "info" : "success"
                } className="text-[9px]">{item.type}</Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {item.rating}
                  </Badge>
                  <span className="text-muted-foreground">{item.installs.toLocaleString()} installs</span>
                </div>
                <span className="font-medium text-foreground">{item.price}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AppPage>
  );
}
