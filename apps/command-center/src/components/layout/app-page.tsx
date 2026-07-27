"use client";

import { AppShell } from "./app-shell";
import { PageLayout } from "./page-layout";

interface AppPageProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function AppPage({ title, subtitle, children }: AppPageProps) {
  return (
    <AppShell>
      <PageLayout title={title} subtitle={subtitle}>
        {children}
      </PageLayout>
    </AppShell>
  );
}
