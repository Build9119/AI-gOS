# AI-GOS Deployment Guide

## Prerequisites
- Docker 24+ and Docker Compose
- Kubernetes cluster (EKS, GKE, or AKS)
- kubectl + helm
- Terraform 1.8+

## Option 1: Docker Compose (Local / Staging)
```bash
# Build images
docker build --build-arg SERVICE=inventory -f Dockerfile.services -t ai-gos/inventory .
docker build -f Dockerfile.frontend -t ai-gos/frontend .

# Start full stack
docker compose up -d

# Verify
curl http://localhost:3000/api/v1/health
```

## Option 2: Kubernetes (Production)

### 2.1 Infrastructure (Terraform)
```bash
cd infra/terraform
terraform init
terraform apply -var environment=production
```
Provision: VPC, EKS cluster, RDS PostgreSQL, ElastiCache Redis.

### 2.2 Deploy Services
```bash
# Create namespace
kubectl apply -k infra/k8s/production/

# Verify
kubectl get pods -n ai-gos -w
kubectl get ingress -n ai-gos
```

### 2.3 Configure Secrets
```bash
kubectl create secret generic ai-gos-secrets -n ai-gos \
  --from-literal=auth_secret=$(openssl rand -base64 32) \
  --from-literal=db_password=<rds-password>
```

## Option 3: Docker Images (CI/CD)
```bash
# Build and push to GHCR
docker tag ai-gos/inventory:latest ghcr.io/ai-gos/inventory:latest
docker push ghcr.io/ai-gos/inventory:latest

# Repeat for all 12 services + frontend
```

## Environment Variables
| Variable | Required | Source |
|----------|----------|--------|
| `DATABASE_URL` | Yes | RDS / Postgres |
| `AUTH_SECRET` | Yes | `openssl rand -base64 32` |
| `AUTH_GITHUB_ID` | No | GitHub OAuth App |
| `AUTH_GITHUB_SECRET` | No | GitHub OAuth App |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | No | Tempo / Grafana |

## Health Check
```bash
# Check all services
for port in 8080 8081 8082 8083 8084 8085 8086 8087 8088 8089 8090; do
  curl -s http://localhost:$port/api/v1/health
done
```

## Smoke Test
```bash
./smoke-test.sh  # 39 tests across all services + frontend
```
