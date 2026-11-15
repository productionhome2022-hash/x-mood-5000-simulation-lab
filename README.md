# Mawdda 5000 Simulation Lab

Private, isolated load-and-lifecycle test harness for the real **Mawdda Platform 2026** repository.

This repository contains only the 5,000-synthetic-persona simulation harness. The application, Flutter tests, backend unit tests, security tests, emulator integration suites, scanner tests, and ordinary CI remain in the primary `mawda-platform` repository.

## What the 5,000-persona run exercises

Against a pinned commit of the primary repository and Firebase Auth/Firestore Emulators only, the harness provisions 5,000 synthetic identities and tests staged cohorts of 500, 1,000, 2,500 and 5,000. It verifies wallet transfers and linked ledgers, idempotent replay, two-way direct messaging and inbox reads, premium profile/store entitlements, discovery, blocking, push-token lifecycle, public-room membership, room events and RSVP lifecycle. Every persona must have explicit coverage for each required lifecycle stage.

## Isolation and safety

- The workflow is manually dispatched; it does not deploy or mutate any live Firebase project.
- Emulator project ID is fixed to `demo-mawda-persona-load`.
- The fixture generator accepts 2–5,000 records and uses reserved `test.mawdda.invalid` email identities.
- No real member data, production credentials, payment gateway, production Storage bucket or live push delivery is used.
- The tested platform source is checked out at an explicit `platform_ref` and built in the workflow. Reports record the source revision in the workflow run.
- Generated fixtures and reports are ignored by Git and retained only as short-lived workflow artifacts.
- The harness imports the compiled Functions from the checked-out primary repository. It does not carry a second copy of Mawdda business logic.

## One-time private-repository access

Because both repositories are private, GitHub Actions in this lab needs a fine-grained personal access token that has **Contents: read only** access to `productionhome2022-hash/mawda-platform`. Add it in this repository under **Settings → Secrets and variables → Actions** with the exact secret name `MAWDDA_PLATFORM_READ_TOKEN`. Do not put the token in a file, workflow variable, commit, or chat. The simulation workflow checks for this secret before attempting the cross-repository checkout.

## Run

Open **Actions → Run 5,000-persona simulation**, choose the exact primary-repository branch, tag or commit to test, and run the workflow. The workflow builds that revision, starts local Auth/Firestore emulators, executes the full lifecycle, and uploads a short-retention JSON report.

A successful simulation is evidence only for the exact tested revision and emulator scenarios. It is not proof of production capacity, live cloud service readiness, mobile-device acceptance, or release approval.
