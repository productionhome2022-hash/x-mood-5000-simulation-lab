"use strict";

function isRetryableFirestoreError(error) {
  const code = error && (error.code ?? error.status);
  if ([10, "10", "ABORTED", "aborted", 14, "14", "UNAVAILABLE", "unavailable", 4, "4", "DEADLINE_EXCEEDED", "deadline_exceeded"].includes(code)) {
    return true;
  }
  const message = String(error && (error.message || error.details) || "");
  return /transaction lock timeout|deadline exceeded|temporarily unavailable/i.test(message);
}

async function withFirestoreTransientRetry(operation, options = {}) {
  const maxAttempts = Number.isSafeInteger(options.maxAttempts) && options.maxAttempts > 0
    ? Math.min(options.maxAttempts, 10) : 8;
  const baseDelayMs = Number.isFinite(options.baseDelayMs) && options.baseDelayMs >= 0
    ? options.baseDelayMs : 250;
  const maxDelayMs = Number.isFinite(options.maxDelayMs) && options.maxDelayMs >= 0
    ? options.maxDelayMs : 5000;
  const sleep = typeof options.sleep === "function"
    ? options.sleep
    : (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      if (!isRetryableFirestoreError(error) || attempt + 1 >= maxAttempts) throw error;
      const delay = Math.min(baseDelayMs * (2 ** attempt), maxDelayMs);
      await sleep(delay);
    }
  }
  throw new Error("FIRESTORE_RETRY_EXHAUSTED");
}

module.exports = { isRetryableFirestoreError, withFirestoreTransientRetry };
