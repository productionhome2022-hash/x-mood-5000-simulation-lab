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
