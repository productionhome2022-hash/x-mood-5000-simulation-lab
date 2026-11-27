"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  isRetryableFirestoreError,
  withFirestoreTransientRetry,
} = require("../scripts/firestore-transient-retry.cjs");

test("recognizes Firestore transient transaction and transport failures", () => {
  for (const error of [
    { code: 10, message: "Transaction lock timeout" },
    { code: "ABORTED" },
    { code: 14 },
    { code: "UNAVAILABLE" },
    { code: 4 },
    { message: "Transaction lock timeout" },
  ]) {
    assert.equal(isRetryableFirestoreError(error), true);
  }
  assert.equal(isRetryableFirestoreError({ code: 7, message: "PERMISSION_DENIED" }), false);
  assert.equal(isRetryableFirestoreError({ code: 9, message: "FAILED_PRECONDITION" }), false);
});

test("retries transient Firestore failures with bounded exponential delays", async () => {
  let calls = 0;
  const delays = [];
  const result = await withFirestoreTransientRetry(async () => {
    calls += 1;
    if (calls < 4) throw { code: 10, message: "Transaction lock timeout" };
    return "joined";
  }, {
    maxAttempts: 5,
    baseDelayMs: 100,
    maxDelayMs: 250,
    sleep: async (ms) => { delays.push(ms); },
  });
  assert.equal(result, "joined");
  assert.equal(calls, 4);
  assert.deepEqual(delays, [100, 200, 250]);
});

test("does not retry permanent authorization or validation failures", async () => {
  let calls = 0;
  await assert.rejects(() => withFirestoreTransientRetry(async () => {
    calls += 1;
    throw { code: 7, message: "PERMISSION_DENIED" };
  }, { sleep: async () => assert.fail("permanent errors must not sleep") }));
  assert.equal(calls, 1);
});

test("stops after the configured retry budget and surfaces the last error", async () => {
  let calls = 0;
  const failure = { code: 10, message: "Transaction lock timeout" };
  await assert.rejects(() => withFirestoreTransientRetry(async () => {
    calls += 1;
    throw failure;
  }, { maxAttempts: 3, sleep: async () => {} }), (error) => error === failure);
  assert.equal(calls, 3);
});
