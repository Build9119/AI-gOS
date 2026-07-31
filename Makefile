.PHONY: build-all build-service dev-frontend dev-backend clean docker-up docker-build help

# ─── Default ─────────────────────────────────────────────────────────────────
help:
	@echo "AI-GOS Makefile"
	@echo "  make dev-frontend   — Start Next.js dev server (:3000)"
	@echo "  make dev-backend    — Start all Go services (8080-8090)"
	@echo "  make build-all      — Build all Go binaries"
	@echo "  make docker-up      — Start full stack via Docker Compose"
	@echo "  make docker-build   — Build all Docker images"
	@echo "  make clean          — Clean build artifacts"

# ─── Frontend ────────────────────────────────────────────────────────────────
dev-frontend:
	cd apps/command-center && pnpm dev

build-frontend:
	cd apps/command-center && pnpm build

# ─── Backend ─────────────────────────────────────────────────────────────────
SERVICES = inventory discovery policy audit security-runtime agent-runtime model-runtime workflow-runtime prompt-runtime connector-hub data-layer identity analytics marketplace event-engine

build-service-%:
	cd services/$* && CGO_ENABLED=0 go build -o bin/service ./cmd/...

build-all:
	@for svc in $(SERVICES); do \
		echo "Building $$svc..."; \
		cd services/$$svc && CGO_ENABLED=0 go build -o bin/service ./cmd/... && cd ../..; \
	done
	@echo "All services built."

dev-backend:
	@for svc in $(SERVICES); do \
		echo "Starting $$svc..."; \
		(cd services/$$svc && go run ./cmd/...) & \
	done
	@echo "Backend services started (ports 8080-8090)"
	@wait

# ─── Docker ──────────────────────────────────────────────────────────────────
docker-build:
	@for svc in $(SERVICES); do \
		echo "Building $$svc image..."; \
		docker build --build-arg SERVICE=$$svc -t ai-gos/$$svc:latest -f Dockerfile .; \
	done
	docker build -t ai-gos/frontend:latest -f Dockerfile.frontend .
	@echo "All Docker images built."

docker-up:
	docker compose up -d

docker-down:
	docker compose down

# ─── Clean ────────────────────────────────────────────────────────────────────
clean:
	@for svc in $(SERVICES); do rm -rf services/$$svc/bin; done
	rm -rf apps/command-center/.next
	@echo "Cleaned."
