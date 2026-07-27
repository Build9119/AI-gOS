#!/bin/bash
set -euo pipefail

# AI-GOS — Deploy to Kubernetes
# Usage: bash scripts/deploy.sh [environment]

ENV="${1:-production}"
NAMESPACE="ai-gos"
SCRIPT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo "🚀 Deploying AI-GOS to $ENV"
echo "═══════════════════════════════"

# Step 1: Namespace
echo "→ Creating namespace..."
kubectl apply -f "$SCRIPT_DIR/infra/k8s/namespace.yaml"

# Step 2: Secrets
if ! kubectl get secret ai-gos-secrets -n $NAMESPACE &>/dev/null; then
  echo "→ Creating secrets..."
  kubectl create secret generic ai-gos-secrets -n $NAMESPACE \
    --from-literal=auth_secret=$(openssl rand -base64 32)
fi

# Step 3: Deploy services
echo "→ Deploying all services..."
kubectl apply -k "$SCRIPT_DIR/infra/k8s/$ENV/"

# Step 4: Wait for rollout
echo "→ Waiting for deployments to roll out..."
for deploy in frontend inventory discovery policy audit security agent model workflow prompt connector data-layer; do
  kubectl rollout status deployment/$deploy -n $NAMESPACE --timeout=5m 2>/dev/null || echo "  ⚠️  $deploy rollout pending"
done

# Step 5: Verify
echo ""
echo "→ Pods:"
kubectl get pods -n $NAMESPACE
echo ""
echo "→ Services:"
kubectl get svc -n $NAMESPACE
echo ""
echo "✅ Deployed to $ENV"
