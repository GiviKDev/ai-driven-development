import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { plan, resolve } from "./policy.mjs";

const path = file => fileURLToPath(new URL(file, import.meta.url));
const json = file => JSON.parse(readFileSync(path(file), "utf8"));
const base = json("baseline.json");
const repo = json("repository.json");
const ok = json("compliant.json");
const drift = json("drift.json");

test("report only missing requirements in stable order", () => {
  assert.deepEqual(plan(base, repo, drift).changes, [
    { field: "minReviews", from: 1, to: 2 },
    { field: "requiredChecks", add: ["tenant-isolation"] },
    { field: "protectedEnvironments", add: ["production"] },
  ]);
});

test("preserve stronger settings and unrelated checks", () => {
  assert.deepEqual(plan(base, repo, { ...ok, minReviews: 3 }).changes, []);
});

test("a second team cannot lower the floor or drop inherited checks", () => {
  const other = { ...repo, repository: "example/docs", minReviews: 0,
    additionalChecks: ["build", "links"], additionalEnvironments: [] };
  assert.deepEqual(resolve(base, other), {
    repository: "example/docs", branch: "main", minReviews: 1,
    requiredChecks: ["build", "dependencies", "links"],
    protectedEnvironments: ["production"],
  });
});

test("a reordered snapshot gives the same plan", () => {
  const shuffled = { ...drift, requiredChecks: [...drift.requiredChecks].reverse() };
  assert.deepEqual(plan(base, repo, shuffled), plan(base, repo, drift));
});

test("rechecking after applying the additions converges", () => {
  const fixed = structuredClone(drift);
  for (const change of plan(base, repo, fixed).changes) {
    if (change.add) fixed[change.field].push(...change.add);
    else fixed[change.field] = change.to;
  }
  assert.deepEqual(fixed, ok);
  assert.deepEqual(plan(base, repo, fixed).changes, []);
});

test("reject floating or mismatched baselines", () => {
  for (const baseline of ["service@latest", "service@2.0.0", "library@1.0.0"]) {
    assert.throws(() => resolve(base, { ...repo, baseline }), /exact baseline/);
  }
});

test("never interpret a different branch or repository as compliant", () => {
  for (const values of [{ branch: "dev" }, { repository: "example/docs" }]) {
    assert.throws(() => plan(base, repo, { ...ok, ...values }), /mismatch/);
  }
});

test("unknown fields and missing evidence fail closed", () => {
  assert.throws(() => resolve(base, { ...repo, skip: true }), /unknown field/);
  assert.throws(() => resolve({ ...base, extra: [] }, repo), /unknown field/);
  const { protectedEnvironments, ...partial } = ok;
  assert.throws(() => plan(base, repo, partial), /missing protectedEnvironments/);
});

test("reject malformed reviews and check lists", () => {
  for (const minReviews of [-1, null, "1", 1.5]) {
    assert.throws(() => resolve(base, { ...repo, minReviews }), /minReviews/);
  }
  for (const requiredChecks of [null, "build", ["a", "a"], [2], [" "], ["x\ny"]]) {
    assert.throws(() => plan(base, repo, { ...ok, requiredChecks }), /requiredChecks/);
  }
});

test("CLI distinguishes pass, drift, invalid data and bad invocation", () => {
  const run = (...files) => spawnSync(process.execPath,
    [path("check.mjs"), ...files.map(path)], { encoding: "utf8" });
  const check = file => run("baseline.json", "repository.json", file);
  const pass = check("compliant.json");
  assert.equal(pass.status, 0, pass.stderr);
  assert.deepEqual(JSON.parse(pass.stdout).changes, []);
  const fail = check("drift.json");
  assert.equal(fail.status, 1, fail.stderr);
  assert.deepEqual(JSON.parse(fail.stdout), plan(base, repo, drift));
  for (const result of [run(), check("absent.json"), check("check.mjs"), check("baseline.json")]) {
    assert.equal(result.status, 2);
    assert.equal(result.stdout, "");
    assert.ok(result.stderr);
  }
});
