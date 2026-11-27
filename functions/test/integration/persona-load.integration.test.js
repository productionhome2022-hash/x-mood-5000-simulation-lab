"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { performance } = require("node:perf_hooks");
const { getFirestore } = require("firebase-admin/firestore");
const {
  startGuestSession,
  getGuestSessionStatus,
} = require("../../lib/index");

const db = getFirestore();
const FIXTURE_PATH = process.env.MAWDDA_LOAD_FIXTURE;
const REPORT_PATH = process.env.MAWDDA_LOAD_REPORT;
const BATCH_SIZE = 50;

function guestRequest(persona) {
  return {
    data: {
      username: persona.username,
      country: persona.country,
      gender: persona.gender,
    },
    auth: {
      uid: persona.uid,
      token: { firebase: { sign_in_provider: "anonymous" } },
    },
  };
}

async function deleteDocuments(collectionName, ids) {
  for (let offset = 0; offset < ids.length; offset += 400) {
    const batch = db.batch();
    for (const id of ids.slice(offset, offset + 400)) {
      batch.delete(db.collection(collectionName).doc(id));
    }
    await batch.commit();
  }
}

test("5000 synthetic personas complete guest onboarding and session status against the Firebase Emulator", {
  timeout: 15 * 60 * 1000,
}, async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore Emulator is required");
  assert.ok(process.env.FIREBASE_AUTH_EMULATOR_HOST, "Auth Emulator is required");
  assert.ok(FIXTURE_PATH, "MAWDDA_LOAD_FIXTURE is required");

  const fixture = JSON.parse(fs.readFileSync(FIXTURE_PATH, "utf8"));
  assert.equal(fixture.scenario, "guest-onboarding-session-lifecycle");
  assert.equal(fixture.personaCount, 5000);
  assert.equal(fixture.personas.length, 5000);

  const ids = fixture.personas.map((persona) => persona.uid);
  assert.equal(new Set(ids).size, 5000);

  const report = {
    scenario: fixture.scenario,
    expectedPersonas: 5000,
    platformSha: process.env.MAWDDA_PLATFORM_SHA || "not-provided",
    labSha: process.env.GITHUB_SHA || "local",
    startedAt: new Date().toISOString(),
    completed: 0,
    failed: 0,
  };
  const startedAt = performance.now();

  await Promise.all([
    deleteDocuments("guestProfiles", ids),
    deleteDocuments("guestSessions", ids),
  ]);

  try {
    for (let offset = 0; offset < fixture.personas.length; offset += BATCH_SIZE) {
      const cohort = fixture.personas.slice(offset, offset + BATCH_SIZE);
      const results = await Promise.allSettled(cohort.map(async (persona) => {
        const request = guestRequest(persona);
        const started = await startGuestSession.run(request);
        assert.equal(started.active, true, `Guest session did not start for ${persona.uid}`);
        const status = await getGuestSessionStatus.run(request);
        assert.equal(status.active, true, `Guest session status is inactive for ${persona.uid}`);
        assert.equal(status.hasProfile, true, `Guest profile is missing for ${persona.uid}`);
      }));
      for (const result of results) {
        if (result.status === "fulfilled") report.completed += 1;
        else {
          report.failed += 1;
          throw result.reason;
        }
      }
    }
    assert.equal(report.completed, 5000);
  } finally {
    report.durationMs = Math.round(performance.now() - startedAt);
    report.finishedAt = new Date().toISOString();
    report.result = report.failed === 0 && report.completed === 5000 ? "passed" : "failed";
    if (REPORT_PATH) {
      fs.mkdirSync(require("node:path").dirname(REPORT_PATH), { recursive: true });
      fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2) + "\n");
    }
    await Promise.all([
      deleteDocuments("guestProfiles", ids),
      deleteDocuments("guestSessions", ids),
    ]);
  }
});
