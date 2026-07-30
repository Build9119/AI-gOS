# AI-GOS — AI Governance Operating System

**Document Version:** 2.0  
**Last Updated:** 2026-07-30  
**Product:** Enterprise AI Operating System (AIOS)  
**Platform Domains:** Core · Governance · Security · Orchestrator · Intelligence · Marketplace · Copilot  
**Core Verbs:** Discover · Govern · Secure · Orchestrate · Optimize

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Quick Start](#2-quick-start)
3. [Project Structure](#3-project-structure)
4. [Frontend Documentation](#4-frontend-documentation)
5. [Backend Services](#5-backend-services)
6. [API Reference](#6-api-reference)
7. [Deployment Guide](#7-deployment-guide)
8. [Development Guide](#8-development-guide)
9. [Monitoring & Operations](#9-monitoring--operations)
10. [Security](#10-security)
11. [Roadmap](#11-roadmap)

---

## 1. Architecture Overview

### 1.1 System Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Browser (User)                      │
└───────────────────────┬─────────────────────────────┘
                        │ HTTPS :3000
                        ▼
┌─────────────────────────────────────────────────────┐
│          Next.js 15 Frontend (35 Pages)              │
│  apps/command-center/                                 │
│  ├── Core: Dashboard / Discovery / Inventory / Reg   │
│  ├── Governance: Lifecycle / Compliance / Risk / Audit│
│  ├── Security: Firewall / PromptShield / DLP / Trust │
│  ├── Orchestrator: Agents / Workflows / Router / Evts│
│  ├── Intelligence: Analytics / Cost / Quality / ROI  │
│  ├── Marketplace: AgentCat / ModelCat / Integrations │
│  └── Auth + Copilot (conversational AI assistant)    │
└───────────────────────┬─────────────────────────────┘
                        │ /api/v1/* (Next.js Rewrites)
                        ▼
┌─────────────────────────────────────────────────────┐
│              Envoy API Gateway                        │
│         Routes to 16 backend services                 │
└──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬─────┘
   │  │  │  │  │  │  │  │  │  │  │  │  │  │  │  │
   ▼  ▼  ▼  ▼  ▼  ▼  ▼  ▼  ▼  ▼  ▼  ▼  ▼  ▼  ▼  ▼
┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌───┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐
│Inv│ │Dis│ │Pol│ │Aud│ │Sec│ │Agt│ │Mod│ │Wkf│ │Prm│ │Con│ │Data│ │ID │ │Anl│ │Mkt│ │Evt│
│808│ │808│ │808│ │808│ │808│ │808│ │808│ │808│ │808│ │808│ │8090│ │809│ │809│ │809│ │809│
│ 0 │ │ 1 │ │ 2 │ │ 3 │ │ 4 │ │ 5 │ │ 6 │ │ 7 │ │ 8 │ │ 9 │ │    │ │ 1 │ │ 2 │ │ 3 │ │ 4 │
└──┘ └──┘ └──┘ └──┘ └──┘ └──┘ └──┘ └──┘ └──┘ └──┘ └───┘ └──┘ └──┘ └──┘ └──┘
   │     │     │     │     │     │     │     │
   ▼     ▼     ▼     ▼     ▼     ▼     ▼     ▼
┌──────┐ ┌──────┐ ┌──────────┐ ┌──────────────────┐
│ PG   │ │ Redis│ │ ClickHse  │ │ Monitoring Stack │
│:5432 │ │:6379 │ │ :8123     │ │ Prom+Graf+Loki   │
└──────┘ └──────┘ └──────────┘ └──────────────────┘
```

### 1.2 Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend Framework | Next.js (App Router) | 15.5 |
| Language (Frontend) | TypeScript (strict) | 5.6 |
| UI Components | shadcn/ui + Tailwind CSS | 3.4 |
| Charts | Recharts | 2.15 |
| Client State | Zustand | 5.0 |
| Server State | TanStack Query | 5.62 |
| Auth | NextAuth.js | 5.0 beta |
| Icons | Lucide React | 0.480 |
| Backend Language | Go | 1.26 |
| API Protocol (Internal) | gRPC + Protobuf | v1 |
| API Protocol (External) | REST + OpenAPI 3.1 | — |
| API Gateway | Envoy Proxy | 1.32 |
| Primary Database | PostgreSQL | 16 |
| Cache | Redis (Valkey) | 7 |
| Analytics DB | ClickHouse | 24 |
| Search | OpenSearch (planned) | — |
| Container Runtime | Docker / Kubernetes | — |
| IaC | Terraform + Terragrunt | 1.8 |
| CI/CD | GitHub Actions | — |
| Monitoring | Prometheus + Grafana + Loki + Tempo | — |
| Package Manager | pnpm | 11.17 |
| Monorepo Tool | Turborepo | 2.10 |

---

## 2. Quick Start

### 2.1 Prerequisites

- **Node.js** ≥ 22.0.0
- **pnpm** ≥ 9.0.0
- **Go** ≥ 1.26
- **Docker** (for database services)
- **Make** (optional, for convenience commands)

### 2.2 One-Command Start (All Services)

```bash
# Terminal 1 — Start databases
docker compose up -d postgres redis clickhouse

# Terminal 2 — Start Go backend services
make dev-backend

# Terminal 3 — Start frontend
make dev-frontend
```

### 2.3 Start Individual Components

```bash
# Start frontend only
cd apps/command-center && pnpm dev

# Start a single backend service
cd services/inventory && GOWORK="/path/to/go.work" go run ./cmd/...

# Start all backend services
for dir in inventory discovery policy audit security-runtime agent-runtime model-runtime workflow-runtime prompt-runtime connector-hub data-layer; do
  cd services/$dir && go run ./cmd/... &
done
```

### 2.4 Access the Application

| Component | URL |
|-----------|-----|
| Frontend | http://localhost:3000 |
| Dev Login | admin@ai-gos.io (click "Continue as Admin") |
| Inventory API | http://localhost:8080 |
| Discovery API | http://localhost:8081 |
| Policy API | http://localhost:8082 |
| Audit API | http://localhost:8083 |
| Security API | http://localhost:8084 |
| Agent Runtime | http://localhost:8085 |
| Model Runtime | http://localhost:8086 |
| Workflow Runtime | http://localhost:8087 |
| Prompt Runtime | http://localhost:8088 |
| Connector Hub | http://localhost:8089 |
| Data Layer | http://localhost:8090 |
| Identity | http://localhost:8091 |
| Analytics | http://localhost:8092 |
| Marketplace | http://localhost:8093 |
| Event Engine | http://localhost:8094 |
| PostgreSQL | localhost:5432 (aigos/aigos_dev) |
| Redis | localhost:6379 |
| ClickHouse | localhost:8123 |
| Grafana | http://localhost:3001 |
| Prometheus | http://localhost:9090 |

---

## 3. Project Structure

```
ai-gos/
│
├── apps/
│   └── command-center/          # Next.js 15 Frontend
│       ├── src/
│       │   ├── app/             # App Router pages (35 routes)
│       │       ├── lifecycle/                # AI Lifecycle Mgmt
│       ├── human-oversight/          # Human Oversight
│       ├── firewall/                 # AI Firewall
│       ├── prompt-shield/            # Prompt Shield
│       ├── dlp/                      # Data Loss Prevention
│       ├── model-router/             # Model Router
│       ├── task-automation/          # Task Automation
│       ├── events/                   # Event Engine
│       ├── analytics/                # AI Analytics
│       ├── quality/                  # Quality Evaluation
│       ├── roi/                      # ROI Dashboard
│       ├── agent-catalog/            # Agent Catalog
│       ├── model-catalog/            # Model Catalog
│       │   │   ├── layout.tsx                # Root layout
│       │   │   ├── dashboard/                # Executive Dashboard
│       │   │   ├── governance/               # AI Governance
│       │   │   ├── compliance/               # Compliance Center
│       │   │   ├── risks/                    # Risk Center
│       │   │   ├── policies/                 # Policy Engine
│       │   │   ├── audit/                    # Audit Center
│       │   │   ├── security/                 # AI Security
│       │   │   ├── trust/                    # Trust Center
│       │   │   ├── identity/                 # Identity
│       │   │   ├── discovery/                # AI Discovery
│       │   │   ├── inventory/                # AI Inventory
│       │   │   ├── registry/                 # AI Registry
│       │   │   ├── marketplace/              # AI Marketplace
│       │   │   ├── cost/                     # Cost Management
│       │   │   ├── optimize/                 # Performance
│       │   │   ├── observability/            # Observability
│       │   │   ├── workflows/                # Workflow Engine
│       │   │   ├── agents/                   # Agent Management
│       │   │   ├── prompts/                  # Prompt Management
│       │   │   ├── model-runtime/            # Model Runtime
│       │   │   ├── copilot/                  # AI Copilot
│       │   │   ├── auth/                     # Auth pages
│       │   │   └── api/auth/                 # NextAuth API routes
│       │   ├── components/
│       │   │   ├── ui/         # shadcn/ui components
│       │   │   ├── layout/     # Sidebar, Topbar, AppShell
│       │   │   ├── cards/      # KPI cards, metric displays
│       │   │   ├── charts/     # Chart wrappers
│       │   │   └── auth/       # AuthProvider
│       │   ├── hooks/          # useTheme, useApiHealth
│       │   ├── lib/            # Utils, auth config, API client, commands
│       │   ├── types/          # TypeScript types
│       │   └── middleware.ts   # Auth middleware
│       ├── tailwind.config.ts
│       ├── next.config.ts      # API proxy rewrites
│       └── .env.local          # Environment variables
│
├── services/
│   ├── inventory/              # AI Asset Inventory (Go)
│   ├── discovery/              # AI Discovery engine (Go)
│   ├── policy/                 # Policy Engine + OPA compliance (Go)
│   │   └── policies/           # Rego compliance packs
│   │       ├── iso_42001.rego
│   │       ├── eu_ai_act.rego
│   │       ├── nist_ai_rmf.rego
│   │       └── soc2.rego
│   ├── audit/                  # Audit Service (Go)
│   ├── security-runtime/       # Security Runtime (Go)
│   ├── agent-runtime/          # Agent Runtime (Go)
│   ├── model-runtime/          # Model Runtime (Go)
│   ├── workflow-runtime/       # Workflow Runtime (Go)
│   ├── prompt-runtime/         # Prompt Runtime (Go)
│   ├── connector-hub/          # Enterprise Connectors (Go)
│   ├── data-layer/             # Enterprise Data Layer (Go)
│   ├── identity/               # Identity & Access (Go) [NEW]
│   ├── analytics/              # Analytics & Intelligence (Go) [NEW]
│   ├── marketplace/            # Marketplace Backend (Go) [NEW]
│   └── event-engine/           # Event Engine (Go) [NEW]
│       └── migrations/         # SQL migrations
│
├── pkg/
│   ├── protos/                 # Generated protobuf Go code
│   │   └── ai-gos/v1/          # 10 .pb.go + 10 _grpc.pb.go files
│   └── shared/                 # Shared Go packages
│       ├── telemetry.go        # OpenTelemetry tracing
│       └── metrics.go          # Prometheus metrics
│
├── protos/
│   ├── ai-gos/v1/              # Protocol Buffer definitions
│   │   ├── inventory.proto
│   │   ├── discovery.proto
│   │   ├── policy.proto
│   │   ├── audit.proto
│   │   └── security.proto
│   └── gen.sh                  # Protobuf generation script
│
├── infra/
│   ├── k8s/                    # Kubernetes manifests (16 services)
│   ├── terraform/              # AWS infrastructure (EKS, RDS, Redis)
│   ├── envoy.yaml              # Envoy gateway configuration
│   ├── prometheus/             # Prometheus scrape config
│   ├── grafana/dashboards/     # Grafana dashboard JSON
│   └── otel/                   # OpenTelemetry collector config
│
├── .github/workflows/          # CI/CD pipeline
├── docker-compose.yml          # 27 containers (16 services + 4 DB + 4 monitoring + gateway + frontend)
├── Dockerfile                  # Multi-stage Go build
├── Dockerfile.frontend         # Next.js production build
├── Makefile                    # Convenience commands
├── ROADMAP.md                  # Implementation roadmap
├── DOCUMENTATION.md            # This file
└── go.work                     # Go workspace (16 modules)
```

---

## 4. Frontend Documentation

### 4.1 Page Routes

| Route | Page | Domain | Auth Required |
|-------|------|--------|---------------|
| `/` | Landing / Hero | Public | No |
| `/auth/signin` | Sign In | Public | No |
| `/dashboard` | Executive Dashboard | Core | Yes |
| `/discovery` | AI Discovery | Core | Yes |
| `/inventory` | AI Inventory | Core | Yes |
| `/registry` | AI Registry | Core | Yes |
| `/policies` | Policy Engine | Core | Yes |
| `/identity` | Identity & Access | Core | Yes |
| `/governance` | AI Governance | Governance | Yes |
| `/lifecycle` | AI Lifecycle Management | Governance | Yes |
| `/compliance` | Compliance Center | Governance | Yes |
| `/risks` | Risk Center | Governance | Yes |
| `/audit` | Audit Center | Governance | Yes |
| `/human-oversight` | Human Oversight | Governance | Yes |
| `/security` | AI Security Center | Security | Yes |
| `/firewall` | AI Firewall | Security | Yes |
| `/prompt-shield` | Prompt Shield | Security | Yes |
| `/dlp` | Data Loss Prevention | Security | Yes |
| `/trust` | Trust Center | Security | Yes |
| `/agents` | Agent Mesh | Orchestrator | Yes |
| `/workflows` | Workflow Engine | Orchestrator | Yes |
| `/model-router` | Model Router | Orchestrator | Yes |
| `/task-automation` | Task Automation | Orchestrator | Yes |
| `/events` | Event Engine | Orchestrator | Yes |
| `/model-runtime` | Model Runtime | Orchestrator | Yes |
| `/prompts` | Prompt Library | Marketplace | Yes |
| `/marketplace` | Integration Hub | Marketplace | Yes |
| `/agent-catalog` | Agent Catalog | Marketplace | Yes |
| `/model-catalog` | Model Catalog | Marketplace | Yes |
| `/cost` | Cost Management | Intelligence | Yes |
| `/optimize` | Performance / Optimize | Intelligence | Yes |
| `/observability` | Observability | Intelligence | Yes |
| `/analytics` | AI Analytics | Intelligence | Yes |
| `/quality` | Quality Evaluation | Intelligence | Yes |
| `/roi` | Business ROI Dashboards | Intelligence | Yes |
| `/copilot` | AI Copilot Chat | Copilot | Yes |

### 4.2 Component Architecture

```
Layout
├── ThemeProvider (dark/light/system)
├── AuthProvider (NextAuth SessionProvider)
├── AppShell
│   ├── Sidebar (collapsible, 5 sections)
│   ├── Topbar (search, notifications, theme toggle, copilot)
│   └── PageContent
│       ├── Card (glass-morphism)
│       ├── Badge (status, severity, category)
│       ├── Button (7 variants)
│       └── Charts (Recharts: Line, Bar, Area, Pie, Radar)
└── Command Palette (⌘K)
```

### 4.3 Theme System

- **Default:** Dark mode
- **Storage:** `localStorage` key `ai-gos-theme` (values: `dark`, `light`, or unset for system)
- **System Detection:** `prefers-color-scheme` media query
- **Flash Prevention:** Inline script in `<head>` applies theme before paint
- **CSS Variables:** HSL-based variable system in `globals.css`

### 4.4 Auth Flow

```
1. User visits protected route (/dashboard)
2. Middleware checks session
3. No session → redirect to /auth/signin
4. User clicks "Continue as Admin (Dev)"
5. NextAuth Credentials provider validates (admin@ai-gos.io)
6. Session created, redirected to /dashboard
7. Middleware sees session → allows access
```

---

## 5. Backend Services

### 5.1 Service Table

| Service | Package | REST | gRPC | Domain | Language | Database |
|---------|---------|------|------|--------|----------|----------|
| Inventory | `inventory-service` | `:8080` | `:50051` | Core | Go | PostgreSQL |
| Discovery | `discovery-service` | `:8081` | `:50052` | Core | Go | Memory |
| Policy | `policy-service` | `:8082` | `:50053` | Core+Governance | Go | Memory |
| Audit | `audit-service` | `:8083` | `:50054` | Governance | Go | PostgreSQL |
| Security | `security-runtime` | `:8084` | `:50055` | Security | Go | Memory |
| Agent | `agent-runtime` | `:8085` | `:50056` | Orchestrator | Go | Memory |
| Model | `model-runtime` | `:8086` | `:50057` | Orchestrator | Go | Memory |
| Workflow | `workflow-runtime` | `:8087` | `:50058` | Orchestrator | Go | Memory |
| Prompt | `prompt-runtime` | `:8088` | `:50059` | Orchestrator+Mkt | Go | Memory |
| Connector | `connector-hub` | `:8089` | `:50060` | Marketplace | Go | Memory |
| Data | `data-layer` | `:8090` | `:50061` | Core | Go | PostgreSQL |
| Identity | `identity-service` | `:8091` | `:51051` | Core | Go | Memory |
| Analytics | `analytics-service` | `:8092` | `:51052` | Intelligence | Go | Memory |
| Marketplace | `marketplace-service` | `:8093` | `:51053` | Marketplace | Go | Memory |
| Event Engine | `event-engine-service` | `:8094` | `:51054` | Orchestrator | Go | Memory |

**Total: 16 Go microservices across 7 platform domains**

### 5.2 Common Service Pattern

Each Go service follows the same structure:

```
services/<name>/
├── cmd/main.go                  # Entry point, dual gRPC+REST server
├── internal/
│   ├── api/
│   │   ├── grpc.go              # gRPC handlers
│   │   └── rest.go              # REST handlers + writeJSON + CORS
│   └── db/
│       └── memory.go            # In-memory store + Seed() data
├── Dockerfile                   # Multi-stage distroless build
├── go.mod                       # Go module
└── migrations/                  # SQL migrations (if applicable)
```

### 5.3 Seeded Data

| Service | Records | Types |
|---------|---------|-------|
| Inventory | 20 AI assets | LLM, Chatbot, Agent, Copilot, Recommendation, Vision |
| Discovery | 8 connectors, 15 results | OpenAI, Azure, AWS, GitHub, M365, Slack |
| Policy | 7 policies + 4 compliance packs | ISO 42001, EU AI Act, NIST AI RMF, SOC 2 |
| Audit | 25 events | policy_enforced, risk_detected, asset_added |
| Security | 15 threat events | prompt_injection, data_leakage, jailbreak |
| Agent | 8 agents | Titan-Search, Spark-Chat, Quantum-Analysis |
| Model | 10 models | GPT-4o, Claude-3.5, Gemini-Ultra, Llama-3.1 |
| Workflow | 10 workflows | Data Pipeline, Compliance Scan, Risk Assessment |
| Prompt | 12 prompt templates | System, Code, Guardrail, Format, Chat |
| Identity | 7 users, 5 roles | RBAC, API keys, service accounts |
| Analytics | 24 metrics | Cost, performance, quality, ROI dashboards |
| Marketplace | 5 agents, 5 models, 4 integrations | Agent/model catalogs, popular items |
| Event Engine | 25 events, 4 rules, 2 webhooks | Event bus, pub/sub, rule engine |
| Connector | 18 connectors | OpenAI, Anthropic, Azure, AWS, GCP, SAP, Salesforce |
| Data Layer | 80+ entities across 8 tables | Knowledge, Models, Agents, Prompts, VDBs |

---

## 6. API Reference

### 6.1 Inventory Service (`:8080`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/health` | Health check |
| GET | `/api/v1/stats` | Aggregate asset statistics |
| GET | `/api/v1/assets` | List all AI assets (filters: `?type=`, `?department=`, `?status=`, `?search=`) |
| GET | `/api/v1/assets/{id}` | Get single asset |
| POST | `/api/v1/assets` | Create new asset |

### 6.2 Discovery Service (`:8081`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/discovery/health` | Health check |
| GET | `/api/v1/discovery/connectors` | List all connectors |
| POST | `/api/v1/discovery/run` | Trigger a scan |
| GET | `/api/v1/discovery/results` | Discovery results (filters: `?source=`, `?status=`) |
| GET | `/api/v1/discovery/shadow` | Shadow AI findings |

### 6.3 Policy Service (`:8082`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/policies/health` | Health check |
| GET | `/api/v1/policies` | List all policies |
| POST | `/api/v1/policies/evaluate` | Evaluate an action against policies |

### 6.4 Audit Service (`:8083`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/audit/health` | Health check |
| GET | `/api/v1/audit/events` | List audit events |
| POST | `/api/v1/audit/events` | Record an audit event |
| GET | `/api/v1/audit/stats` | Audit statistics |

### 6.5 Security Runtime (`:8084`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/security/health` | Health check |
| POST | `/api/v1/security/check-prompt` | Check prompt for injection |
| POST | `/api/v1/security/check-response` | Check response for leakage |
| GET | `/api/v1/security/threats` | List threats (filters: `?severity=`, `?status=`, `?type=`) |
| GET | `/api/v1/security/summary` | Threat summary statistics |

### 6.6 Agent Runtime (`:8085`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/agents/health` | Health check |
| GET | `/api/v1/agents` | List all agents |
| GET | `/api/v1/agents/{id}` | Get agent details |
| POST | `/api/v1/agents/deploy` | Deploy a new agent |
| DELETE | `/api/v1/agents/{id}` | Delete an agent |
| POST | `/api/v1/agents/{id}/stop` | Stop an agent |
| POST | `/api/v1/agents/{id}/start` | Start an agent |

### 6.7 Model Runtime (`:8086`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/models/health` | Health check |
| GET | `/api/v1/models` | List all models |
| GET | `/api/v1/models/{id}` | Get model details |

### 6.8 Workflow Runtime (`:8087`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/workflows/health` | Health check |
| GET | `/api/v1/workflows` | List all workflows |
| GET | `/api/v1/workflows/{id}` | Get workflow details |

### 6.9 Prompt Runtime (`:8088`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/prompts/health` | Health check |
| GET | `/api/v1/prompts` | List all prompts |
| GET | `/api/v1/prompts/{id}` | Get prompt details |

### 6.10 Connector Hub (`:8089`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/connectors/health` | Health check |
| GET | `/api/v1/connectors` | List all connectors |
| GET | `/api/v1/connectors/{id}` | Get connector details |
| GET | `/api/v1/connectors/discovery` | Discovery results |
| GET | `/api/v1/connectors/shadow` | Shadow AI findings |
| POST | `/api/v1/connectors/scan` | Trigger a scan |

### 6.11 Data Layer (`:8090`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/data/health` | Health check |
| GET | `/api/v1/data/knowledge` | Knowledge base entries |
| GET | `/api/v1/data/telemetry` | Telemetry data (filters: `?asset_id=`, `?from=`, `?to=`) |
| GET | `/api/v1/data/models` | Model registry |
| GET | `/api/v1/data/agents` | Agent definitions |
| GET | `/api/v1/data/prompts` | Prompt library |
| GET | `/api/v1/data/vector-dbs` | Vector database inventory |

### 6.12 Frontend API Proxy

All backend APIs are accessible via the Next.js proxy at `http://localhost:3000/api/v1/*`,
which rewrites to each service's port internally.

```
http://localhost:3000/api/v1/health          → inventory:8080
http://localhost:3000/api/v1/assets/...      → inventory:8080
http://localhost:3000/api/v1/stats            → inventory:8080
http://localhost:3000/api/v1/discovery/...   → discovery:8081
http://localhost:3000/api/v1/policies/...    → policy:8082
http://localhost:3000/api/v1/audit/...       → audit:8083
http://localhost:3000/api/v1/security/...    → security:8084
http://localhost:3000/api/v1/agents/...      → agent-runtime:8085
http://localhost:3000/api/v1/models/...      → model-runtime:8086
http://localhost:3000/api/v1/workflows/...   → workflow-runtime:8087
http://localhost:3000/api/v1/prompts/...     → prompt-runtime:8088
http://localhost:3000/api/v1/connectors/...  → connector-hub:8089
http://localhost:3000/api/v1/data/...        → data-layer:8090
http://localhost:3000/api/v1/identity/...    → identity:8091
http://localhost:3000/api/v1/analytics/...   → analytics:8092
http://localhost:3000/api/v1/marketplace/... → marketplace:8093
http://localhost:3000/api/v1/events/...      → event-engine:8094
```

---

## 7. Deployment Guide

### 7.1 Docker Deployment

```bash
# Build all images
make docker-build

# Start full stack
make docker-up

# View logs
docker compose logs -f

# Stop
make docker-down
```

### 7.2 GitHub Actions CI/CD Pipeline

The CI/CD pipeline (`.github/workflows/ci.yml`) has 5 stages:

1. **Lint** — Go vet, frontend linting
2. **Build Go** — Compile all 16 services
3. **Build Frontend** — Next.js production build
4. **Security Scan** — Trivy vulnerability scanner
5. **Docker** — Build & push to GHCR (main branch only)
6. **Deploy** — Apply K8s manifests (main branch only)

### 7.3 Kubernetes Deployment

```bash
# Create namespace
kubectl apply -f infra/k8s/namespace.yaml

# Deploy all services
kubectl apply -f infra/k8s/

# Check status
kubectl get pods -n ai-gos
kubectl get services -n ai-gos
```

### 7.4 Terraform (AWS)

```bash
cd infra/terraform
terraform init
terraform plan -var environment=production
terraform apply -var environment=production
```

Creates:
- VPC with public/private subnets
- EKS cluster (Kubernetes 1.31)
- RDS PostgreSQL (db.t3.medium)
- ElastiCache Redis (cache.t3.micro)

### 7.5 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `AUTH_URL` | Yes | Frontend URL for auth callbacks |
| `AUTH_SECRET` | Yes | NextAuth encryption secret |
| `AUTH_GITHUB_ID` | No | GitHub OAuth App client ID |
| `AUTH_GITHUB_SECRET` | No | GitHub OAuth App client secret |
| `NEXT_PUBLIC_API_URL` | Yes | Backend API base URL |
| `DATABASE_URL` | For PG services | PostgreSQL connection string |

---

## 8. Development Guide

### 8.1 Adding a New Page

1. Create route directory: `mkdir src/app/<route>/`
2. Create `page.tsx` with `"use client"` directive
3. Use `AppPage` wrapper for consistent layout
4. Import `Card`, `Badge`, `Button` from `@/components/ui/`
5. Add route to `protectedRoutes` in `lib/auth.ts`
6. The sidebar auto-links via the section/items structure

### 8.2 Adding a New Go Service

1. Copy template from an existing service
2. Update `cmd/main.go` with correct ports
3. Update `internal/db/memory.go` with Seed() data
4. Update `internal/api/rest.go` with routes
5. Add to `go.work`
6. Add to `docker-compose.yml`
7. Add to `infra/k8s/`
8. Run `go build ./services/<name>/cmd/...` to verify

### 8.3 Code Generation

```bash
# Generate protobuf Go code
cd protos && ./gen.sh && cd ..

# Copy generated code to pkg/protos
cp protos/gen/ai-gos/v1/*.go pkg/protos/ai-gos/v1/
```

### 8.4 Adding New Dependencies

```bash
# Frontend
cd apps/command-center && pnpm add <package>

# Go service
cd services/inventory && go get <package>
```

---

## 9. Monitoring & Operations

### 9.1 Health Checks

Every Go service exposes:
- `GET /api/v1/health` — Returns JSON `{"status":"ok","service":"<name>"}`
- `GET /metrics` — Prometheus-formatted metrics (via pkg/shared/metrics.go)

### 9.2 Docker Compose Monitoring Stack

| Service | Port | Purpose |
|---------|------|---------|
| Prometheus | `:9090` | Metrics collection and alerting |
| Grafana | `:3001` | Visualization dashboards |
| Loki | `:3100` | Log aggregation |
| Tempo | `:3200` | Distributed tracing |

### 9.3 Logging

All Go services use structured JSON logging via `pkg/shared/telemetry.go`:
```json
{"time":"2026-07-24T12:00:00Z","level":"INFO","msg":"service started","service":"inventory"}
```

---

## 10. Security

### 10.1 Authentication

- **Dev Login:** Credentials provider (admin@ai-gos.io)
- **Production:** GitHub OAuth or Auth0/SSO
- **Session:** JWT stored in HTTP-only cookies
- **Middleware:** Route protection on all 35 dashboard pages

### 10.2 Security Runtime

The security-runtime service provides:
- Prompt injection detection (pattern-based + risk scoring)
- Response DLP (data leakage prevention)
- Threat event logging and alerting
- Agent permission enforcement via OPA

### 10.3 Infrastructure Security

- TLS 1.3 for all external traffic
- mTLS between services (via Istio service mesh)
- Secrets managed via HashiCorp Vault
- Container images built on distroless base (no shell, no package manager)
- Security scanning in CI/CD pipeline (Trivy)
- WORM/immutable storage for audit logs

---

## 11. Roadmap

### Phase 4 — Launch Readiness (Current)

| Priority | Task | Status |
|----------|------|--------|
| P1 | Connect dashboard to live API data | ❌ |
| P1 | Wire up all 22 pages to backends | ❌ |
| P1 | Add loading/error states to all pages | ❌ |
| P1 | End-to-end integration tests | ❌ |
| P2 | Unit tests (Vitest) | ❌ |
| P2 | E2E tests (Playwright) | ❌ |
| P2 | Go test suite | ❌ |
| P3 | Docker push to GHCR | ❌ |
| P3 | K8s deployment | ❌ |
| P3 | DNS / TLS setup | ❌ |
| P4 | API documentation (OpenAPI) | ❌ |
| P4 | Deployment guide | ❌ |

### Future Phases

| Phase | Focus | Timeline |
|-------|-------|----------|
| 4 | Launch Readiness | 1-2 weeks |
| 5 | Real Connectors | 2-3 weeks |
| 6 | AI Marketplace | 3-4 weeks |
| 7 | Multi-Cloud & On-Prem | 4-6 weeks |
| 8 | Advanced Analytics | 6-8 weeks |

---

*© 2026 AI-GOS. All rights reserved.*  
*Document generated 2026-07-24.*
