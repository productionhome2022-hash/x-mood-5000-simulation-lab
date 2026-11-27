# Mawdda 5000-Persona Simulation Lab — Isolation & Zero-Firebase-Deploy Policy

- **Updated (UTC):** `2026-11-27 10:58:58 UTC`
- **Simulation Lab Repository:** `productionhome2022-hash/mawdda-5000-simulation-lab`
- **Lab Default & Active Branch:** `codex/mawda-full-platform-implementation`
- **Upstream Full Platform Reference:** `productionhome2022-hash/mawda-platform` (`codex/mawda-full-platform-implementation` @ `4fdcac0a451f9b848709ea72285b7209a5d8bf7c`)
- **Protected iOS Bundle ID:** `com.mawdda.platform.app`

## Mandatory Lab Rules
1. **Test & Simulation Purpose Only:** `productionhome2022-hash/mawdda-5000-simulation-lab` is strictly an isolated simulation and testing environment for the 5000-persona scenarios and Full Platform verification.
2. **Zero Firebase / Cloud Deployment:** Nothing from `productionhome2022-hash/mawdda-5000-simulation-lab` may ever be deployed, published, or connected to live/hosted **Firebase**, **Google Cloud**, or **Cloudflare**.
3. **One-Way Controlled Sync:** Updates flow strictly from `productionhome2022-hash/mawda-platform:codex/mawda-full-platform-implementation` into `productionhome2022-hash/mawdda-5000-simulation-lab:codex/mawda-full-platform-implementation` via `scripts/sync-from-platform.sh` while preserving lab scenarios, synthetic datasets, test tools, and logs.
4. **No Back-Contamination:** Synthetic simulation data, fixtures, and logs must never be pushed into `productionhome2022-hash/mawda-platform`.

## Owner authorization and exact-source alignment — 2026-11-27

The owner explicitly authorized internal GitHub validation and 5,000-persona simulation in this repository. This supersedes any earlier statement requiring another separate commission before running the lab. The primary platform repository remains the only source of product code; the lab is the only location for the large-scale persona harness, synthetic fixtures, scenario orchestration and simulation reports.

- Platform source branch: `codex/mawda-full-platform-implementation`.
- Platform source SHA for the current governance alignment: `1d2fd0d919ce9e09678b75345b817fb795f737f` (re-check the latest Full Platform HEAD before each run; never assume this SHA remains current).
- Lab branch: `codex/mawda-full-platform-implementation`.
- Every run must record exact platform SHA, lab SHA, scenario identifier, cohort size, duration, result, workflow run URL and artifact/report.
- Use synthetic accounts/data and Firebase Auth/Firestore/Storage emulators only. No production project, production credentials, live push, payment provider, production storage, GCP/Cloudflare resource, deployment or billing.
- Never back-sync lab-only fixtures, reports or harness changes into the platform repository.
- The lab's ordinary CI validates only harness syntax, workflow YAML and isolation. The large-scale 5,000-persona run is a separate manually dispatchable workflow, with a push-triggered run when the harness itself changes. Every accepted result must identify the exact platform and lab SHAs.
- A successful YAML or harness-validation workflow is not a successful 5,000-persona simulation.
