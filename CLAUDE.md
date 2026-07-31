# AI-GOS — AI Governance Operating System

## Project Overview
Enterprise AI Operating System with 5 core verbs: **Discover · Govern · Secure · Orchestrate · Optimize**. Monorepo with Next.js 15 frontend (35 pages) + 16 Go microservices + PostgreSQL/Redis/ClickHouse data layer.

## Platform Architecture
```
AI-GOS Platform — 7 Domains, 16 Services, 35 Pages

Core[:8080-8090] + Governance + Security + Orchestrator + Intelligence + Marketplace + Copilot
```

## Quick Start
```bash
make dev-backend    # Start all 16 Go services (ports 8080-8094)
make dev-frontend   # Start Next.js dev server (:3000)
pnpm test           # Run Vitest unit tests
pnpm test:e2e       # Run Playwright E2E tests
```

## Platform Domains
| Domain | Services | Pages | Description |
|--------|----------|-------|-------------|
| **Core** | inventory, discovery, policy, identity, data-layer | 6 | Discovery, inventory, policy, IAM, runtime |
| **Governance** | audit, policy | 6 | Lifecycle, compliance, risk, audit, oversight |
| **Security** | security-runtime | 5 | Firewall, prompt shield, DLP, threat detection |
| **Orchestrator** | agent-runtime, model-runtime, workflow-runtime, prompt-runtime, event-engine | 5 | Agent mesh, workflows, model router, events |
| **Intelligence** | analytics | 6 | Analytics, cost, performance, quality, ROI |
| **Marketplace** | marketplace, connector-hub | 4 | Agent/model catalogs, prompts, integrations |
| **Copilot** | (frontend) | 1 | Conversational AI assistant |

## Key Files
- `apps/command-center/` — Next.js 15 frontend (35 pages, auth, theme)
- `services/*/` — 16 Go microservices (each with cmd/ internal/{api,db}/)
- `pkg/protos/` — Generated protobuf Go code (10 .pb.go files)
- `pkg/shared/` — Shared telemetry + metrics packages
- `infra/k8s/production/` — Production K8s manifests (HPA, PDB, network policies)
- `infra/terraform/` — AWS infrastructure (EKS, RDS, ElastiCache)
- `docker-compose.yml` — 27-container dev environment
- `smoke-test.sh` — 39-test smoke test suite
- `PLATFORM.md` — Comprehensive platform architecture document

## Service Ports
| Port | Service | Domain |
|------|---------|--------|
| 8080 | inventory | Core |
| 8081 | discovery | Core |
| 8082 | policy | Core+Governance |
| 8083 | audit | Governance |
| 8084 | security-runtime | Security |
| 8085 | agent-runtime | Orchestrator |
| 8086 | model-runtime | Orchestrator |
| 8087 | workflow-runtime | Orchestrator |
| 8088 | prompt-runtime | Orchestrator+Marketplace |
| 8089 | connector-hub | Marketplace |
| 8090 | data-layer | Core |
| 8091 | identity | Core |
| 8092 | analytics | Intelligence |
| 8093 | marketplace | Marketplace |
| 8094 | event-engine | Orchestrator |

## Auth
- Dev login: admin@ai-gos.io (Credentials provider)
- Production: GitHub OAuth or Auth0/SSO
- Middleware protects all 35 dashboard pages

## Tech Stack
| Layer | Tech |
|---|---|
| Frontend | Next.js 15 + TypeScript + Tailwind + shadcn/ui |
| Backend | Go 1.26 + gRPC + REST |
| Database | PostgreSQL 16 + Redis + ClickHouse |
| Auth | NextAuth.js v5 |
| Charts | Recharts |
| Testing | Vitest + Playwright |
| CI/CD | GitHub Actions |
| Infra | Docker + K8s + Terraform (AWS) |
