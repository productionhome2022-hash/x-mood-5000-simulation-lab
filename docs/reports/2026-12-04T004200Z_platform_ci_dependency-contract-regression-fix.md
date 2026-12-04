# Platform CI dependency-contract regression correction

- **Report ID:** XMOOD-2026-12-04-004200-PLATFORM-DEPENDENCY-CONTRACT-FIX
- **UTC:** 2026-12-04T00:42:00Z
- **Scope:** platform (mirrored evidence)
- **Status:** source correction committed; post-fix CI validation pending
- **Authorized branch:** `main`
- **Platform source SHA:** `50f695edc0bb001028839d2806c53b1ed723ed97`
- **Lab HEAD SHA:** `b2237f60da6c501fff674239e60dd8837690b06f`

## Finding and root cause

Three workflows failed on platform SHA `c07d9fe20814d759f3e625ba2bfd0a46fd32dd03` because the same Functions compatibility test contained a double-escaped regular-expression matcher for the dependency audit JSON redirect. The workflow correctly writes `npm audit --json > npm-audit.json`, but the test expected literal backslashes in the filename/newline pattern.

Exact evidence:
- [Dependency Security Audit run 47235410522](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47235410522), job `Functions dependency audit (Node 22)`, step 5 `Verify patched cross-spawn lockfile and emulator project identifiers`; 6 passed, 1 failed. Exact assertion: `The input did not match the regular expression /npm audit --json > npm-audit\\.json\\r?\\n/`.
- [Domain regression run 47235410683](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47235410683), job `Retention and room reservation emulator regression`, step `Compile and run backend unit tests`; test 158 failed with the same assertion, while the rest of the 527-test suite passed or was skipped as recorded in the log.
- [Dependency override candidate run 47235410597](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47235410597), job `Generate and verify isolated Firebase SDK security candidate`, step 9 `Run Functions build and full unit suite`; test 158 failed with the same assertion. Subsequent focused wallet/store, call-signaling, retention, featured-ad and store-gifting emulator steps passed; candidate audit reported zero advisories.

The dependency workflow itself uses the canonical `npm-audit.json` path. The defect was the stale over-escaped assertion in the shared test, not an npm advisory or a production dependency defect. The domain and candidate failures are therefore the same root cause, not three independent defects.

## Correction committed

- File: `functions/test/dependency-security-compatibility.test.js`
- Change: corrected the regex to match the literal dot and optional CRLF/LF newline in the actual workflow line: `/npm audit --json > npm-audit\.json\r?\n/`.
- Commit: [50f695edc0bb001028839d2806c53b1ed723ed97](https://github.com/productionhome2022-hash/x-mood-platform/commit/50f695edc0bb001028839d2806c53b1ed723ed97).

No dependency versions, audit thresholds, workflow enforcement, secrets, Firebase resources, production data, or simulation code were changed.

## Validation

- The failing exact-SHA job logs were read for all three workflows.
- The corrected source was committed directly to the authorized `main` branch.
- The new commit currently has no returned Actions runs and no status checks in the GitHub API response. Therefore the test correction has **not yet been validated by post-change CI**, and no passing test result is claimed.
- The prior candidate run's focused emulator tests passed, but those results are on the pre-fix SHA and do not close the compatibility-test defect.
- No local test suite was run in this execution environment.

## Cross-repository documentation repair

The lab index contained the paired 2026-12-03 22:25 dependency-audit report entry, while the platform index and platform report copy had been removed by a later repository-tree restoration. The exact existing lab report content was restored to the platform's approved `docs/reports/` path. Both indexes are being synchronized with the new report entry; completion is conditional on read-back equality.

## Remaining work and restrictions

1. Obtain post-fix CI evidence for SHA `50f695edc0bb001028839d2806c53b1ed723ed97`; investigate any new failure from its exact job/step logs.
2. Confirm both report copies and both indexes are byte-identical after commits.
3. Reconcile any additional failures only after comparing them to current HEAD and later successful runs.
4. Lab current-HEAD Actions validation remains unavailable from the commit-specific run query; no 5,000-persona simulation, simulation-specific suite, load test, production mutation, deployment, or billing action was run.
