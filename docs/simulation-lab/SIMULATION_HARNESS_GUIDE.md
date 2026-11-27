# Mawdda 5000-Persona Simulation Harness

This directory documents the isolated simulator integrated into the Simulation Lab's Full Platform default branch.

- The application and trusted business logic are checked out from the primary repository at an immutable commit SHA.
- The harness creates synthetic identities only and runs against Firebase Auth and Firestore emulators.
- The workflow is manually dispatched; pushes and pull requests do not launch a full 5,000-persona run.
- No Firebase, Google Cloud, Cloudflare, hosting, production credentials, live member data, billing, or payment provider is used.
- At dispatch, the workflow resolves the current `codex/mawda-full-platform-implementation` HEAD from the primary repository and checks out that immutable SHA. An optional `platform_ref` input may pin a different exact 40-character commit SHA for historical reproduction.
- Generated `artifacts/personas.json` and `artifacts/report.json` are ignored by Git and uploaded only as short-retention workflow artifacts.

## Harness files

- `scripts/generate-persona-load-fixtures.cjs`: deterministic synthetic persona generator.
- `scripts/run-load-test.sh`: starts local Auth/Firestore emulators and runs the integration lifecycle.
- `test/persona-load.integration.test.js`: wallet, messaging, store, profile, discovery, blocking, push-token, room and event lifecycle coverage.
- `.github/workflows/run-persona-simulation.yml`: manual exact-SHA simulation workflow.
- `.github/workflows/validate-lab.yml`: syntax and safety validation on the Full Platform default branch.

The store purchase fixture publishes the SKU through the platform owner callable, captures its server-managed catalog version, and supplies that exact version to each purchase. The platform's version guard remains unchanged.

A successful run proves only the exact source SHA and emulator scenarios tested. It is not evidence of production capacity, live cloud readiness, device acceptance, or release approval.
