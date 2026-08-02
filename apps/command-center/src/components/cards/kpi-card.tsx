"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string | number;
  prefix?: string;
  suffix?: string;
  trend?: { value: string; positive?: boolean; neutral?: boolean };
  icon?: ReactNode;
  className?: string;
  valueClassName?: string;
  barColor?: string;
  barValue?: number;
  href?: string;
  onClick?: () => void;
  subtitle?: string;
}

export function KpiCard({
  label, value, prefix, suffix, trend, icon, className, valueClassName, barColor, barValue, href, onClick, subtitle,
}: KpiCardProps) {
  const content = (
    <>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{label}</span>
        <span className="flex items-center gap-1">
          {icon && <span className="text-muted-foreground group-hover:text-electric transition-colors">{icon}</span>}
          {href && <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/60 group-hover:text-electric transition-colors" />}
        </span>
      </div>
      <div className="flex items-end gap-2">
        {prefix && <span className="text-lg text-muted-foreground mb-1">{prefix}</span>}
        <p className={cn("text-3xl font-bold text-foreground", valueClassName)}>{value}</p>
        {suffix && <span className="text-lg text-muted-foreground mb-1">{suffix}</span>}
      </div>
      {subtitle && <p className="text-[11px] text-muted-foreground mt-1">{subtitle}</p>}
      {barValue !== undefined && (
        <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${barValue}%`, background: barColor || "linear-gradient(90deg, #10b981, #00d4ff)" }}
          />
        </div>
      )}
      {trend && (
        <div className="flex items-center gap-2 mt-2 text-xs">
          <span className={cn(
            trend.positive ? "text-emerald-500" : trend.neutral ? "text-muted-foreground" : "text-red-400"
          )}>
            {trend.value}
          </span>
        </div>
      )}
    </>
  );

  const classNameBase = cn(
    "rounded-2xl p-5 glass border border-border/50 hover:border-electric/20 transition-all duration-300 hover:shadow-glow-electric group",
    href || onClick ? "cursor-pointer" : "",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classNameBase} onClick={onClick}>
        {content}
      </Link>
    );
  }
  return (
    <div className={classNameBase} onClick={onClick} role={onClick ? "button" : undefined}>
      {content}
    </div>
  );
}
