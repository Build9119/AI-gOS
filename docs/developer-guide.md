# AI-GOS Developer Guide

## Getting Started

### Prerequisites
```bash
node --version  # ≥22.0.0
go version      # ≥1.26
docker --version # ≥24.0
pnpm --version  # ≥9.0 (install: npm install -g pnpm)
```

### Clone & Install
```bash
git clone <repo> ai-gos && cd ai-gos
pnpm install
```

### Start Development
```bash
# Terminal 1 — Backend services
make dev-backend

# Terminal 2 — Frontend
make dev-frontend

# Open http://localhost:3000
# Login: admin@ai-gos.io (click "Continue as Admin")
```

## Project Structure
```
ai-gos/
  apps/command-center/        # Next.js 15 frontend
    src/app/                  # 22 route pages
    src/components/           # shadcn/ui + layout + cards
    src/lib/                  # Auth config, API client, utils
    src/hooks/                # Theme, API health
  services/                   # 12 Go microservices
    *_service/                # Each service:
      cmd/main.go             # Entry point
      internal/api/           # gRPC + REST handlers
      internal/db/            # Data store (memory → postgres)
  pkg/                        # Shared Go packages
    protos/                   # Generated protobuf code
    shared/                   # Telemetry, metrics
  protos/                     # .proto definitions
  infra/                      # K8s, Terraform, monitoring
  docs/                       # Documentation
```

## Adding a Page
1. Create `apps/command-center/src/app/<route>/page.tsx`
2. Use `"use client"` directive + `AppPage` wrapper
3. Add route to `lib/auth.ts` protectedRoutes array

## Adding a Go Service
1. Copy template from existing service
2. Update ports in `cmd/main.go`
3. Add to `go.work`
4. Add to `docker-compose.yml`
5. Run `go build ./services/<name>/cmd/...`

## Running Tests
```bash
pnpm test              # 28 Vitest unit tests
pnpm test:e2e          # 5 Playwright E2E tests
pnpm test:coverage     # Coverage report
bash smoke-test.sh     # 39 integration tests
```

## Protobuf Generation
```bash
cd protos && ./gen.sh && cd ..
cp protos/gen/ai-gos/v1/*.go pkg/protos/ai-gos/v1/
```

## Common Tasks
```bash
pnpm build             # Production frontend build
pnpm lint              # Lint check
docker compose up -d   # Start all containers
make clean             # Remove build artifacts
```
