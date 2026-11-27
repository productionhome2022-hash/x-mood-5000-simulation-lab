# Mawdda 5000-Persona Simulation Lab — Isolation & Zero-Firebase-Deploy Policy

- **Updated (UTC):** `2026-11-27 10:58:58 UTC`
- **Simulation Lab Repository:** `productionhome2022-hash/mawdda-5000-simulation-lab`
- **Lab Default & Active Branch:** `codex/mawda-full-platform-implementation`
- **Upstream Full Platform Reference:** `productionhome2022-hash/mawda-platform` (`codex/mawda-full-platform-implementation` @ `fbb98aa79f143e4ce404e92ad010c2404b86b089`)
- **Protected iOS Bundle ID:** `com.mawdda.platform.app`

## Mandatory Lab Rules
1. **Test & Simulation Purpose Only:** `productionhome2022-hash/mawdda-5000-simulation-lab` is strictly an isolated simulation and testing environment for the 5000-persona scenarios and Full Platform verification.
2. **Zero Firebase / Cloud Deployment:** Nothing from `productionhome2022-hash/mawdda-5000-simulation-lab` may ever be deployed, published, or connected to live/hosted **Firebase**, **Google Cloud**, or **Cloudflare**.
3. **One-Way Controlled Sync:** Updates flow strictly from `productionhome2022-hash/mawda-platform:codex/mawda-full-platform-implementation` into `productionhome2022-hash/mawdda-5000-simulation-lab:codex/mawda-full-platform-implementation` via `scripts/sync-from-platform.sh` while preserving lab scenarios, synthetic datasets, test tools, and logs.
4. **No Back-Contamination:** Synthetic simulation data, fixtures, and logs must never be pushed into `productionhome2022-hash/mawda-platform`.

## Owner authorization and exact-source alignment — 2026-11-27

The owner explicitly authorized internal GitHub validation and 5,000-persona simulation in this repository. This supersedes any earlier statement requiring another separate commission before running the lab. The primary platform repository remains the only source of product code; the lab is the only location for the large-scale persona harness, synthetic fixtures, scenario orchestration and simulation reports.

- Platform source branch: `codex/mawda-full-platform-implementation`.
- Platform source SHA for the current governance alignment: `57097da5bacd25bb4c089e397744204de03564a4` (re-check the latest Full Platform HEAD before each run; never assume this SHA remains current).
- Lab branch: `codex/mawda-full-platform-implementation`.
- Every run must record exact platform SHA, lab SHA, scenario identifier, cohort size, duration, result, workflow run URL and artifact/report.
- Use synthetic accounts/data and Firebase Auth/Firestore/Storage emulators only. No production project, production credentials, live push, payment provider, production storage, GCP/Cloudflare resource, deployment or billing.
- Never back-sync lab-only fixtures, reports or harness changes into the platform repository.
- The lab's ordinary CI and simulation workflow must be enabled through GitHub Actions; the large-scale run is separate from normal PR checks and must be explicitly identified as a 5,000-persona simulation.
- A successful YAML or harness-validation workflow is not a successful 5,000-persona simulation.
