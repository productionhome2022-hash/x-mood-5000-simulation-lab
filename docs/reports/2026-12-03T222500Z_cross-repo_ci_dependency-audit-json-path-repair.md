# Cross-repository CI repair — dependency audit evidence path

- Report ID: XMOOD-2026-12-03-222500-DEPENDENCY-AUDIT-JSON-PATH
- UTC: 2026-12-03T22:25:00Z
- Scope: cross-repo (platform repair; mirrored evidence)
- Status: repair committed; CI verification pending
- Platform repository: productionhome2022-hash/x-mood-platform
- Lab repository: productionhome2022-hash/x-mood-5000-simulation-lab
- Branch: main (sole authorized branch)
- Platform HEAD at report preparation: 88e6b1e6569df18ceadba8fbae538bf5b9d90dce
- Lab HEAD at report preparation: 16ee7fae72e4633abacf1cc3fff8100d38e51881

## Original failure and root cause

Platform run [47215117274](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47215117274) failed in **Dependency Security Audit** → **Functions dependency audit (Node 22)** → **Run npm audit and preserve machine-readable evidence** (step 6). The workflow redirected the JSON output to `npm-audit.jsonn`, while the workflow's parser and uploader treated it as the audit JSON. Node attempted to load the JSON file as a JavaScript module and raised `SyntaxError: Unexpected token ':'`; the step then reported `Invalid or incomplete npm audit JSON` and exited 2. The audit command's actual output was valid JSON; the filename typo prevented correct parsing and blocked the security gate from evaluating advisory counts.

The existing dependency compatibility test used a substring assertion that accepted the misspelled `.jsonn` path because it also contains the expected `.json` prefix. The regression test therefore did not detect this defect.

## Changes committed

Platform only:
- `.github/workflows/dependency-security-audit.yml`: corrected all references from `npm-audit.jsonn` to `npm-audit.json`, including parser, summary generation, enforcement, and artifact upload.
- `functions/test/dependency-security-compatibility.test.js`: strengthened the assertion to require the exact newline-terminated `npm-audit.json` output path, reject the misspelled name, and verify the uploaded artifact path.

Commits:
- Workflow correction: [321a6038c5cb6631c99a68de54397170ecc0f946](https://github.com/productionhome2022-hash/x-mood-platform/commit/321a6038c5cb6631c99a68de54397170ecc0f946)
- Regression assertion: [88e6b1e6569df18ceadba8fbae538bf5b9d90dce](https://github.com/productionhome2022-hash/x-mood-platform/commit/88e6b1e6569df18ceadba8fbae538bf5b9d90dce)
- Lab source was not changed; its recorded HEAD is included only for cross-repository correlation.

## Validation evidence

Observed before repair:
- Compatibility test in run 47215117274 passed 7/7, demonstrating the old assertion was insufficient.
- Audit job failed at step 6 with the exact error described above.
- Remediation preview completed successfully and did not change package.json or package-lock.json; this preview is not evidence that the baseline audit has zero advisories.

Post-repair:
- Workflow file was read back from main and confirmed to contain no `jsonn` reference.
- Test file was read back from main and confirmed to include the stronger exact-path assertion.
- New CI runs on the repaired HEAD are still running at report preparation: [Dependency Security Audit run 47217011578](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47217011578), [Flutter/domain regression run 47217011594](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47217011594), [economy regression run 47217011570](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47217011570), and [CodeQL push run 47217010575](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47217010575). No post-repair pass is claimed yet.

## Historical versus current status

- Historical failure on platform SHA 19fec343cd21c8562e7bedcf61d4b6b72bb7d047: root cause repaired on later main commits; post-repair verification remains pending.
- Platform main at 88e6b1e6569df18ceadba8fbae538bf5b9d90dce: verification is in progress; the dependency audit result is not yet known.
- Lab main at 16ee7fae72e4633abacf1cc3fff8100d38e51881: latest observed workflows are successful at older SHAs, while earlier lab failures are historical; no lab simulation engine or simulation-specific suite was run.

## Remaining work and restrictions

1. Inspect the post-repair workflow jobs and logs after completion; confirm the audit parses the JSON, reports advisory counts, and preserves the zero-advisory gate.
2. If the audit now fails because actual advisories remain, investigate the package paths and safe non-breaking fixes; do not bypass or weaken the gate.
3. Do not run the 5,000-persona simulation, paid workloads, deployment, production mutations, or any restricted operation.
4. This report must be byte-identical in both repositories, and both report indexes must be updated and read back identically before documentation is considered complete.
