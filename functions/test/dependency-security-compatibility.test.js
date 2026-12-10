const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const lock = require("../package-lock.json");
const manifest = require("../package.json");

test("cross-spawn is patched against the command-injection advisory", () => {
  const entry = lock.packages["node_modules/cross-spawn"];
  assert.equal(entry.version, "7.1.2");
  assert.equal(
    entry.resolved,
    "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz",
  );
});

test("Firebase Emulator project identifiers are valid and whitespace-free", () => {
  const projectIds = Object.values(manifest.scripts ?? {}).flatMap((script) =>
    [...script.matchAll(/--project(?:=|\s+)(?:"([^"]+)"|'([^']+)'|([^\s]+))/g)]
      .map((match) => match[1] ?? match[2] ?? match[3]),
  );

  assert.ok(projectIds.length > 0, "Expected emulator project IDs in npm scripts");
  for (const projectId of projectIds) {
    assert.match(
      projectId,
      /^[a-z][a-z0-9-]*$/,
      `Invalid Firebase Emulator project identifier: ${JSON.stringify(projectId)}`,
    );
  }
});

test("retired lab dependency audit remains a safe read-only guard on main", () => {
  const workflowPath = path.join(
    __dirname,
    "../../.github/workflows/dependency-security-audit.yml",
  );
  const workflow = fs.readFileSync(workflowPath, "utf8");
  assert.match(workflow, /name:\s*Retired lab dependency security audit \(read-only guard\)/);
  assert.match(workflow, /permissions:\s*\r?\n\s+contents:\s*read/);
  assert.match(workflow, /Confirm duplicate dependency audit retirement/);
});

test("dependency remediation preview workflow guard is retired safely in lab", () => {
  const workflowPath = path.join(
    __dirname,
    "../../.github/workflows/dependency-security-audit.yml",
  );
  const workflow = fs.readFileSync(workflowPath, "utf8");
  assert.match(workflow, /This duplicate lab audit is retired to avoid duplicate failures and notifications\./);
});

test("Firebase SDK security baseline and transitive overrides remain pinned", () => {
  const expectedOverrides = {
    "@grpc/grpc-js": "1.14.7",
    "@google-cloud/pubsub": "6.4.1",
    "@opentelemetry/core": "2.12.1",
    archiver: "8.0.0",
    glob: "14.0.7",
    "google-gax": "6.17.0",
    "googleapis-common": "9.3.1",
    minimatch: "11.0.10",
    rimraf: "6.1.4",
    uuid: "11.1.1",
    "zip-stream": "7.0.5",
    "gaxios@6.7.1": "7.3.1",
    "gaxios@7.1.3": "7.3.1",
  };
  assert.equal(manifest.dependencies?.["firebase-admin"], "^14.5.1");
  assert.equal(manifest.dependencies?.["firebase-functions"], "^7.4.0");
  assert.equal(manifest.devDependencies?.["firebase-tools"], "^15.37.0");
  for (const [name, version] of Object.entries(expectedOverrides)) {
    assert.equal(manifest.overrides?.[name], version, `Missing security override: ${name}`);
  }
  for (const [name, version] of Object.entries({
    "firebase-admin": "14.5.1",
    "firebase-functions": "7.4.0",
    "firebase-tools": "15.37.0",
    "@google-cloud/pubsub": "6.4.1",
    "@opentelemetry/core": "2.12.1",
    archiver: "8.0.0",
    glob: "14.0.7",
    "google-gax": "6.17.0",
    "googleapis-common": "9.3.1",
    minimatch: "11.0.10",
    uuid: "11.1.1",
    "zip-stream": "7.0.5",
    "@grpc/grpc-js": "1.14.7",
  })) {
    assert.equal(lock.packages[`node_modules/${name}`]?.version, version, `Unexpected locked version: ${name}`);
  }
});

