#!/usr/bin/env bash
set -euo pipefail
export ADMIN_EMAIL=test@example.com
export ADMIN_PASSWORD='TestPass123!'
export JWT_SECRET='0123456789012345678901234567890123456789'
export PORT=3100
export DATA_DIR=/tmp/lan-e2e-data
node server.js &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' EXIT
for attempt in {1..30}; do
  if curl -fsS http://127.0.0.1:3100/api/health >/dev/null; then break; fi
  sleep 0.2
done
node scripts/e2e.mjs
