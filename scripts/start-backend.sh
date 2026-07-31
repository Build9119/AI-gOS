#!/bin/bash
SERVICES="inventory discovery policy audit security-runtime agent-runtime model-runtime workflow-runtime prompt-runtime connector-hub data-layer identity analytics marketplace event-engine"
LOG_DIR="/tmp/ai-gos-logs"
mkdir -p "$LOG_DIR"

for svc in $SERVICES; do
  echo "Starting $svc..."
  cd "/workspace/services/$svc" && nohup go run ./cmd/... > "$LOG_DIR/$svc.log" 2>&1 &
  echo $! > "$LOG_DIR/$svc.pid"
  sleep 0.5
done

echo "All 16 services started. PIDs saved in $LOG_DIR/*.pid"
echo "Logs in $LOG_DIR/*.log"

# Keep running
while true; do
  sleep 30
done
