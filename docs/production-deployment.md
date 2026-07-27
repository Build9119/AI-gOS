# AI-GOS Production Deployment Runbook

## Prerequisites
- GitHub account with repository access
- AWS account with admin permissions
- Domain name (e.g., ai-gos.io)
- Docker installed locally

## Step 1: Push Docker Images to GitHub Container Registry

```bash
# Login to GHCR
echo $GITHUB_TOKEN | docker login ghcr.io -u $GITHUB_USERNAME --password-stdin

# Tag and push all images
SERVICES="inventory discovery policy audit security-runtime agent-runtime model-runtime workflow-runtime prompt-runtime connector-hub data-layer frontend"
for svc in $SERVICES; do
  docker tag ai-gos/$svc:latest ghcr.io/YOUR_ORG/ai-gos-$svc:latest
  docker push ghcr.io/YOUR_ORG/ai-gos-$svc:latest
done
```

## Step 2: Provision AWS Infrastructure

```bash
cd infra/terraform
terraform init
terraform apply -var environment=production -auto-approve
```

This creates:
- VPC with public/private subnets across 2 AZs
- EKS cluster (Kubernetes 1.31) with managed node group
- RDS PostgreSQL (db.t3.medium, Multi-AZ)
- ElastiCache Redis (cache.t3.micro)

## Step 3: Configure kubectl

```bash
aws eks update-kubeconfig --region us-east-1 --name ai-gos-production
kubectl get nodes  # Verify connectivity
```

## Step 4: Deploy AI-GOS to Kubernetes

```bash
# Create namespace and secrets
kubectl apply -f infra/k8s/namespace.yaml
kubectl create secret generic ai-gos-secrets -n ai-gos \
  --from-literal=auth_secret=$(openssl rand -base64 32) \
  --from-literal=db_password=$(terraform output -raw db_password)

# Deploy all services
kubectl apply -k infra/k8s/production/

# Monitor rollout
kubectl get pods -n ai-gos -w
```

## Step 5: Configure DNS and TLS

```bash
# Get the load balancer hostname
kubectl get svc -n ingress-nginx

# Create DNS records:
# app.ai-gos.io → CNAME → <elb-hostname>
# api.ai-gos.io → CNAME → <elb-hostname>

# TLS is handled automatically by cert-manager
kubectl get certificate -n ai-gos
```

## Step 6: Verify Production Deployment

```bash
# Test endpoints
curl https://app.ai-gos.io/api/v1/health
curl https://api.ai-gos.io/api/v1/health

# Run smoke tests against production
BASE_URL=https://app.ai-gos.io bash smoke-test.sh
```

## Step 7: Enable Monitoring

```bash
# Deploy Prometheus + Grafana
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm install prometheus prometheus-community/kube-prometheus-stack -n ai-gos
kubectl get svc -n ai-gos prometheus-grafana  # Grafana URL
```

## Rollback Plan

```bash
# Rollback a service
kubectl rollout undo deployment/inventory -n ai-gos

# Rollback infrastructure
cd infra/terraform && terraform plan -destroy
```
