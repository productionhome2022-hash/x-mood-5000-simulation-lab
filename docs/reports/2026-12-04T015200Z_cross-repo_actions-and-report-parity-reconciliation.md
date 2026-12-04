# X-MOOD Cross-Repository Actions and Reporting Reconciliation

- **Report ID:** XMOOD-2026-12-04-015200-CROSS-REPO-ACTIONS-REPORT-PARITY
- **UTC:** 2026-12-04T01:52:00Z
- **Scope:** cross-repo
- **Status:** historical CI failures reconciled; dependency audit and domain/candidate/economy checks have newer passing evidence; scanner exact-current-head validation remains pending; report parity restored
- **Authorized branch:** `main`
- **Platform HEAD at audit:** `4d791dd9a63edec490ddd6316ecb8e8c35fcdc20`
- **Lab HEAD at audit:** `c7291e9ae8ab371a278a156bb79e34ee1dfd7261`

## Governance and repository state

Read the current `docs/governance/DUAL_REPOSITORY_REPORTING_POLICY.md` in both repositories (blob SHA `604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a`) and the platform's current main-only authorization and Super Owner Lock Charter. Both authorize routine engineering and documentation directly on `main`; they do not authorize deployment, production mutation, billing, destructive production actions, or an unapproved 5,000-persona simulation.

Both repositories have `main` as their only branch returned by branch search. No open PRs or open Issues were returned for either repository.

## Actions window reviewed

Fetched the latest 50 Actions runs for each repository:

- Platform: 50 runs — 38 successes, 5 failures, 5 cancellations, 1 queued, and 1 in progress.
- Lab: 50 runs — 20 successes, 14 failures, and 16 cancellations.

These are run records, not unique defects. Historical failures were compared against later runs and current source. Gmail search returned 50 GitHub notification threads; recent notification claims were checked against their matching GitHub run records rather than accepted as status evidence.

## Platform failure reconciliation

### Dependency Security Audit

- Earlier failures on `c07d9fe` and `27cef4c` were superseded.
- The exact-SHA audit on platform commit `04cc4a50c68fec7fbd28274c29e318e50d080c1c` completed successfully: [run 47244528844](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47244528844).
- Job: `Functions dependency audit (Node 22)`.
- Steps `Run npm audit and preserve machine-readable evidence` and `Enforce zero dependency advisories` succeeded.
- The current workflow writes, parses, gates, and uploads `npm-audit.json`, not the historical misspelled variants.
- This closes the audit-path defect on the tested source SHA; the later report/index commits are documentation-only and have their own push workflows in progress.

### Domain regression

- Failure on `c07d9fe` (run [47235410683](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47235410683)) was the shared stale assertion in `functions/test/dependency-security-compatibility.test.js`.
- The exact test failure was `not ok 158`: the test expected an over-escaped regular-expression pattern for the npm audit redirect.
- The same suite passed on `50f695e` in [run 47238560780](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47238560780) and on `27cef4c` in [run 47241964608](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47241964608).
- The latter run's Flutter UI analysis/widget tests and retention/room reservation backend job both passed. Thus the older domain failure is superseded; the current documentation-only commits did not change test code.

### Functions dependency override candidate and economy

- Candidate regression passed on `50f695e` in [run 47238560729](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47238560729) and on `27cef4c` in [run 47241964595](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47241964595).
- Economy regression passed on `50f695e` in [run 47238560732](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47238560732) and on `27cef4c` in [run 47241964569](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47241964569).
- The audit failure on `27cef4c` was subsequently corrected by commit `04cc4a50c68fec7fbd28274c29e318e50d080c1c` and the audit passed there.

### Media scanner regression — validation still pending

- Historical failure: [run 47193718273](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47193718273), SHA `e6db69c8adc2014fcc8da89ba51d43a8a73a95bb`.
- Job: `Build scanner dependencies and run real media processor tests`.
- Step: `Enforce scanner dependency audit result`.
- Scanner's 24 media/security tests passed and npm reported zero advisories, but the enforcement step failed with `ENOENT: no such file or directory, open 'npm-audit-exit.txt'`; the same historical workflow revision also contained the malformed `npm-audit.jsonnn` evidence path.
- The current `.github/workflows/scanner-regression.yml` on `main` consistently uses `npm-audit.json`, and its job default working directory is `scanner`, matching the relative `npm-audit-exit.txt` read/write.
- No scanner run was found on the current source baseline in the latest 50-run window. Therefore the old failure is not treated as a current code failure, but scanner current-head validation remains open until a safe, exact-current-head run occurs.

## Lab reconciliation

- Current lab HEAD at audit: `c7291e9ae8ab371a278a156bb79e34ee1dfd7261`, a report-index synchronization commit.
- Historical Lab Functions dependency audit failure on `363aed4` was superseded by later passing runs on `798cf8e`, `90e6c95`, and `533f5a6`.
- The media/emulator regression passed on `798cf8e` in [run 46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991).
- These are safe, limited historical checks, not proof of a 5,000-persona simulation. No simulation engine, simulation-specific test suite, or load test was executed in this cycle.

## Reporting parity repair

The lab index contained the 2026-12-04 00:42 dependency-contract report entry while the platform index and platform report copy were absent. The exact report body was restored to the platform's approved `docs/reports/` path, and the platform index was synchronized to the lab index.

Read-back verification confirmed:
- Paired 00:42 report copies have identical blob SHA `7e2e17f859791aed992506fdaebb875f40ad93b3`.
- Both `docs/reports/INDEX.md` files have identical blob SHA `998b244080661b56f157c70b757c6cd0de4f103e`.

This repairs the missing mirror; it does not change the historical report's stated validation status.

## Changes and validation performed in this cycle

- Documentation-only commits on platform `main`: restored the missing report copy and synchronized the report index.
- No source-code change was needed in this cycle; the previous source repair is already present.
- Read current governance, authorization, and lock documents; confirmed both default branches are `main`.
- Retrieved and reconciled the latest 50 Actions run summaries per repository and 50 GitHub notification threads from Gmail.
- Read exact job steps and logs for the failed platform domain and scanner runs, plus the current dependency audit job.
- Confirmed report and index mirror equality after the documentation repair.
- No local test suite was run in this environment. No deployment, production mutation, billing action, destructive operation, or 5,000-persona simulation was run.

## Remaining work and decisions

1. Run a safe scanner regression against the current platform source revision to verify the corrected scanner audit evidence path and zero-advisory gate.
2. Re-run or otherwise obtain exact-current-head domain and other required safe validation after the documentation-only commits if the normal push workflows do not cover them.
3. Verify the lab's current source validation freshness separately; the latest lab HEAD is documentation-only, and no full simulation evidence is claimed.
4. Continue distinguishing code/CI acceptance from device acceptance, release readiness, simulation acceptance, and production authorization.

No Super Owner decision is required for the completed documentation mirror correction. Existing sovereign restrictions remain in force.
