# AI-GOS — AI Governance Operating System

## Project Overview
Enterprise AI Operating System with 5 core verbs: **Discover · Govern · Secure · Orchestrate · Optimize**. Monorepo with Next.js 15 frontend (22 pages) + 12 Go microservices + PostgreSQL/Redis/ClickHouse data layer.

## Quick Start
```bash
make dev-backend    # Start all 12 Go services (ports 8080-8090)
make dev-frontend   # Start Next.js dev server (:3000)
pnpm test           # Run 28 Vitest unit tests
pnpm test:e2e       # Run 5 Playwright E2E tests
```

## Architecture
```
Frontend (Next.js 15) → API Proxy → Envoy Gateway (:8085) → 12 Go Services
  ├── inventory (:8080)   ├── discovery (:8081)   ├── policy (:8082)
  ├── audit (:8083)       ├── security (:8084)    ├── agent-runtime (:8085)
  ├── model-runtime (:8086) ├── workflow-runtime (:8087) ├── prompt-runtime (:8088)
  ├── connector-hub (:8089) └── data-layer (:8090)
  └── PostgreSQL + Redis + ClickHouse
```

## Key Files
- `apps/command-center/` — Next.js 15 frontend (22 pages, auth, theme)
- `services/*/` — 12 Go microservices (each with cmd/ internal/{api,db}/)
- `pkg/protos/` — Generated protobuf Go code (10 .pb.go files)
- `pkg/shared/` — Shared telemetry + metrics packages
- `infra/k8s/production/` — Production K8s manifests (HPA, PDB, network policies)
- `infra/terraform/` — AWS infrastructure (EKS, RDS, ElastiCache)
- `docker-compose.yml` — 23-container dev environment
- `smoke-test.sh` — 39-test smoke test suite

## Auth
- Dev login: admin@ai-gos.io (Credentials provider)
- Production: GitHub OAuth or Auth0/SSO
- Middleware protects all 22 dashboard pages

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
