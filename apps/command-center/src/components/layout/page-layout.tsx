"use client";

import { Topbar } from "./topbar";

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function PageLayout({ title, subtitle, children }: PageLayoutProps) {
  return (
    <>
      <Topbar title={title} subtitle={subtitle} />
      <main className="p-6">{children}</main>
    </>
  );
}
