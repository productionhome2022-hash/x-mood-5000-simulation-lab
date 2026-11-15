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

Both repositories are private, so the lab needs a narrowly scoped read-only token to check out the real platform source.

1. In GitHub, open **Settings → Developer settings → Fine-grained personal access tokens → Generate new token**.
2. Set the resource owner to `productionhome2022-hash`.
3. Choose **Only select repositories** and select only `mawda-platform`.
4. Grant **Contents: Read-only**. Do not grant write, administration, Actions, or other permissions.
5. Create the token, then open this lab repository's **Settings → Secrets and variables → Actions → New repository secret**.
6. Set the exact secret name to `MAWDDA_PLATFORM_READ_TOKEN` and paste the token as its value. Never commit it, put it in a workflow file, or paste it into chat.

After the secret exists and the primary repository's CI is green, open **Actions → Run 5,000-persona simulation**, and enter the exact immutable primary-repository commit SHA in `platform_ref`. The workflow checks out that revision, builds its backend, and runs against Firebase Auth/Firestore emulators only.

## Run

Open **Actions → Run 5,000-persona simulation**, choose the exact primary-repository branch, tag or commit to test, and run the workflow. The workflow builds that revision, starts local Auth/Firestore emulators, executes the full lifecycle, and uploads a short-retention JSON report.

A successful simulation is evidence only for the exact tested revision and emulator scenarios. It is not proof of production capacity, live cloud service readiness, mobile-device acceptance, or release approval.
