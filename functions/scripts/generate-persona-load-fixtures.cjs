#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const countArg = process.argv.find((value) => value.startsWith("--count="));
const outputArg = process.argv.find((value) => value.startsWith("--output="));
const count = Number(countArg ? countArg.slice("--count=".length) : 5000);
const output = outputArg ? outputArg.slice("--output=".length) : "mawdda-load-artifacts/personas.json";

if (!Number.isSafeInteger(count) || count !== 5000) {
  throw new Error("This governed scenario requires exactly 5000 synthetic personas.");
}

const personas = Array.from({ length: count }, (_, index) => {
  const ordinal = String(index + 1).padStart(5, "0");
  return {
    uid: `mawdda_load_guest_${ordinal}`,
    username: `load_guest_${ordinal}`,
    country: "US",
    gender: index % 2 === 0 ? "male" : "female",
    cohort: Math.floor(index / 500) + 1,
  };
});

const target = path.resolve(process.cwd(), output);
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, JSON.stringify({
  schemaVersion: 1,
  scenario: "guest-onboarding-session-lifecycle",
  personaCount: personas.length,
  generatedAt: new Date().toISOString(),
  personas,
}, null, 2) + "\n", { flag: "w" });

console.log(`Generated exactly ${personas.length} synthetic personas at ${target}`);
