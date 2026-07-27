#!/bin/bash
set -euo pipefail

# AI-GOS — Push Docker Images to GitHub Container Registry
# Usage: GITHUB_USERNAME=your_user GITHUB_TOKEN=your_token bash scripts/push-images.sh

REGISTRY="ghcr.io"
ORG="${GITHUB_USERNAME:-ai-gos}"
SERVICES="inventory discovery policy audit security-runtime agent-runtime model-runtime workflow-runtime prompt-runtime connector-hub data-layer frontend"

if [ -z "${GITHUB_TOKEN:-}" ]; then
  echo "❌ GITHUB_TOKEN not set"
  echo "   Usage: GITHUB_USERNAME=your_user GITHUB_TOKEN=your_token bash $0"
  exit 1
fi

echo "🔐 Logging in to $REGISTRY..."
echo "$GITHUB_TOKEN" | docker login $REGISTRY -u "${GITHUB_USERNAME}" --password-stdin

for svc in $SERVICES; do
  echo "→ Pushing ai-gos/$svc..."
  docker tag "ai-gos/$svc:latest" "$REGISTRY/$ORG/ai-gos-$svc:latest"
  docker push "$REGISTRY/$ORG/ai-gos-$svc:latest"
  docker tag "ai-gos/$svc:latest" "$REGISTRY/$ORG/ai-gos-$svc:$(date +%Y%m%d)"
  docker push "$REGISTRY/$ORG/ai-gos-$svc:$(date +%Y%m%d)"
done

echo ""
echo "✅ All 13 images pushed to $REGISTRY/$ORG/"
echo "   - Tagged: latest + $(date +%Y%m%d)"
