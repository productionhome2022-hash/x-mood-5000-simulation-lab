#!/usr/bin/env bash
set -euo pipefail

LAB_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PLATFORM_ROOT="${MAWDA_PLATFORM_ROOT:?MAWDA_PLATFORM_ROOT must point to the checked-out Mawdda Platform source}"

node "$LAB_ROOT/scripts/generate-persona-load-fixtures.cjs" \
  --count=5000 \
  --output="$LAB_ROOT/artifacts/personas.json"

cd "$PLATFORM_ROOT/functions"
export NODE_PATH="$PLATFORM_ROOT/functions/node_modules${NODE_PATH:+:$NODE_PATH}"
export MAWDA_PLATFORM_ROOT="$PLATFORM_ROOT"
export MAWDDA_LOAD_FIXTURE="$LAB_ROOT/artifacts/personas.json"
export MAWDDA_LOAD_REPORT="$LAB_ROOT/artifacts/report.json"

npx firebase emulators:exec \
  --config ../firebase.json \
  --only auth,firestore \
  --project demo-mawda-persona-load \
  "node --test '$LAB_ROOT/test/persona-load.integration.test.js'"
