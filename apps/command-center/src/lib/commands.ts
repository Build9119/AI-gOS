export interface CommandItem {
  name: string;
  description: string;
  url: string;
  icon: string;
}

export const navItems = [
  { id: "governance", label: "Governance", url: "/governance", icon: "Shield" },
  { id: "compliance", label: "Compliance", url: "/compliance", icon: "ClipboardCheck" },
  { id: "risks", label: "Risk", url: "/risks", icon: "AlertTriangle" },
  { id: "policies", label: "Policy Engine", url: "/policies", icon: "FileCheck" },
  { id: "audit", label: "Audit Center", url: "/audit", icon: "BookOpen" },
  { id: "security", label: "Security", url: "/security", icon: "Lock" },
  { id: "trust", label: "Trust Center", url: "/trust", icon: "BadgeCheck" },
  { id: "identity", label: "Identity", url: "/identity", icon: "Key" },
  { id: "discovery", label: "Discovery", url: "/discovery", icon: "Search" },
  { id: "inventory", label: "Inventory", url: "/inventory", icon: "Database" },
  { id: "registry", label: "Registry", url: "/registry", icon: "BookOpen" },
  { id: "marketplace", label: "Marketplace", url: "/marketplace", icon: "ShoppingCart" },
  { id: "cost", label: "Cost Management", url: "/cost", icon: "DollarSign" },
  { id: "optimize", label: "Performance", url: "/optimize", icon: "BarChart3" },
  { id: "observability", label: "Observability", url: "/observability", icon: "Activity" },
  { id: "workflows", label: "Workflow Engine", url: "/workflows", icon: "Workflow" },
  { id: "agents", label: "Agent Management", url: "/agents", icon: "Bot" },
  { id: "prompts", label: "Prompt Management", url: "/prompts", icon: "MessageSquare" },
] as const;

export type NavItemId = (typeof navItems)[number]["id"];

export const commandItems: CommandItem[] = [
  { name: "AI Governance", description: "Governance overview and controls", url: "/governance", icon: "Shield" },
  { name: "Compliance Center", description: "Multi-framework compliance tracking", url: "/compliance", icon: "ClipboardCheck" },
  { name: "Risk Center", description: "Risk analysis and mitigation", url: "/risks", icon: "AlertTriangle" },
  { name: "Policy Engine", description: "Governance policy management", url: "/policies", icon: "FileCheck" },
  { name: "Audit Center", description: "Audit trail and compliance exports", url: "/audit", icon: "BookOpen" },
  { name: "AI Security Center", description: "Threat detection and response", url: "/security", icon: "Lock" },
  { name: "Trust Center", description: "Trust scores and certifications", url: "/trust", icon: "BadgeCheck" },
  { name: "Identity Management", description: "Users, roles, and SSO", url: "/identity", icon: "Key" },
  { name: "AI Discovery", description: "Connector scanning and discovery", url: "/discovery", icon: "Search" },
  { name: "AI Inventory", description: "Complete AI asset inventory", url: "/inventory", icon: "Database" },
  { name: "AI Registry", description: "Model and agent registry", url: "/registry", icon: "BookOpen" },
  { name: "AI Marketplace", description: "Agent, model, and prompt catalog", url: "/marketplace", icon: "ShoppingCart" },
  { name: "Cost Management", description: "AI spend tracking and optimization", url: "/cost", icon: "DollarSign" },
  { name: "Optimize Center", description: "Cost, performance, and resource optimization", url: "/optimize", icon: "BarChart3" },
  { name: "Observability", description: "Service health and telemetry", url: "/observability", icon: "Activity" },
  { name: "Workflow Engine", description: "AI workflow orchestration", url: "/workflows", icon: "Workflow" },
  { name: "Agent Management", description: "AI agent lifecycle", url: "/agents", icon: "Bot" },
  { name: "Prompt Management", description: "Prompt library and guardrails", url: "/prompts", icon: "MessageSquare" },
  { name: "AI Copilot", description: "AI governance assistant", url: "/copilot", icon: "MessageSquareText" },
];