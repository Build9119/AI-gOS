#!/bin/bash
set -euo pipefail

PASS=0
FAIL=0
BASE="http://localhost:3000"

ok()   { PASS=$((PASS+1)); echo "  ✅ $1"; }
fail() { FAIL=$((FAIL+1)); echo "  ❌ $1"; }

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║     AI-GOS — Smoke Test Suite                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# ─── 1. Frontend Pages ────────────────────────────────────────────────
echo "📁 Frontend Pages"
echo ""

for path in / /auth/signin /dashboard /governance /compliance /risks /policies \
  /audit /security /trust /identity /discovery /inventory /registry \
  /marketplace /cost /observability /workflows /agents /prompts /model-runtime /copilot; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "${BASE}${path}" 2>&1 || echo "000")
  if [ "$code" = "200" ] || [ "$code" = "307" ]; then ok "${path} → ${code}"; else fail "${path} → ${code}"; fi
done

# ─── 2. Auth Endpoints ────────────────────────────────────────────────
echo ""
echo "🔐 Auth"
echo ""

code=$(curl -s -o /dev/null -w "%{http_code}" "${BASE}/api/auth/session" 2>&1 || echo "000")
[ "$code" = "200" ] && ok "Session endpoint → ${code}" || fail "Session endpoint → ${code}"

# ─── 3. Backend APIs ──────────────────────────────────────────────────
echo ""
echo "⚙️  Backend Services"
echo ""

for path in health stats assets discovery/connectors policies/health \
  audit/health security/health agents/health models/health \
  workflows/health prompts/health connectors/health data/health; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "${BASE}/api/v1/${path}" 2>&1 || echo "000")
  [ "$code" = "200" ] && ok "API /api/v1/${path} → ${code}" || fail "API /api/v1/${path} → ${code}"
done

# ─── 4. Backend Service Data ──────────────────────────────────────────
echo ""
echo "📊 Backend Data Verification"
echo ""

assets=$(curl -s "${BASE}/api/v1/assets" 2>/dev/null | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('total',0))" 2>/dev/null || echo "0")
[ "$assets" -gt 0 ] && ok "Inventory: ${assets} assets loaded" || fail "Inventory: no assets"

connectors=$(curl -s "${BASE}/api/v1/connectors" 2>/dev/null | python3 -c "import sys,json; d=json.load(sys.stdin); print(len(d.get('connectors',[])))" 2>/dev/null || echo "0")
[ "$connectors" -gt 0 ] && ok "Connectors: ${connectors} connectors" || fail "Connectors: none found"

# ─── 5. Middleware ─────────────────────────────────────────────────────
echo ""
echo "🛡️  Auth Middleware"
echo ""

code=$(curl -s -o /dev/null -w "%{http_code}" "${BASE}/dashboard" 2>&1 || echo "000")
[ "$code" = "307" ] && ok "Dashboard redirects unauthenticated → ${code}" || fail "Dashboard: wrong status ${code}"

# ─── Summary ───────────────────────────────────────────────────────────
echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
printf "║     Results:  %d passed, %d failed                        ║\n" $PASS $FAIL
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""
