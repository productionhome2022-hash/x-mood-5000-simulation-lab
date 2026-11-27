#!/usr/bin/env bash
set -euo pipefail

PLATFORM_REMOTE_URL="${PLATFORM_REMOTE_URL:-https://github.com/productionhome2022-hash/mawda-platform.git}"
PLATFORM_BRANCH="${PLATFORM_BRANCH:-codex/mawda-full-platform-implementation}"
LAB_BRANCH="${LAB_BRANCH:-codex/mawda-full-platform-implementation}"

git fetch --tags --prune origin
git remote get-url platform_origin >/dev/null 2>&1 || git remote add platform_origin "$PLATFORM_REMOTE_URL"
git fetch platform_origin "$PLATFORM_BRANCH"

git checkout "$LAB_BRANCH"
git merge --no-edit "platform_origin/${PLATFORM_BRANCH}"

NEW_SHA="$(git rev-parse "platform_origin/${PLATFORM_BRANCH}")"
mkdir -p docs/simulation-lab
cat <<MD > docs/simulation-lab/PLATFORM_SYNC.md
# Mawdda 5000-Persona Simulation Lab — Platform Synchronization Record

- **Source Platform Repository:** \`productionhome2022-hash/mawda-platform\`
- **Source Platform Branch:** \`${PLATFORM_BRANCH}\`
- **Synchronized Platform Commit SHA:** \`${NEW_SHA}\`
- **Last Synchronized (UTC):** \`$(date -u +"%Y-%m-%d %H:%M:%S UTC")\`
- **Lab Repository:** \`productionhome2022-hash/mawdda-5000-simulation-lab\`
- **Lab Target Branch:** \`${LAB_BRANCH}\`
- **Firebase / Cloud Deployment Status:** STRICTLY PROHIBITED (Simulation & Local Test Only)

## Independence & Preservation Rules
1. Simulation tools, 5000-persona scenarios, synthetic datasets, test fixtures, and simulation logs remain inside \`productionhome2022-hash/mawdda-5000-simulation-lab\`.
2. Never deploy or publish anything from this lab repository to Firebase, Google Cloud, or Cloudflare.
MD

git add docs/simulation-lab/PLATFORM_SYNC.md
if ! git diff --cached --quiet; then
  git commit -m "chore(lab): record platform sync SHA ${NEW_SHA:0:12}"
fi
echo "Synced ${LAB_BRANCH} with ${PLATFORM_BRANCH} at SHA ${NEW_SHA} (Zero-Firebase-Deploy enforced)"
