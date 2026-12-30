// Compare effective settings. Never execute a command from a manifest.
function fields(record, label, keys) {
  if (!record || typeof record !== "object" || Array.isArray(record)) {
    throw new Error(label + " must be an object");
  }
  for (const key of Object.keys(record)) {
    if (!keys.includes(key)) throw new Error(label + ": unknown field " + key);
  }
  for (const key of keys) {
    if (!Object.hasOwn(record, key)) throw new Error(label + ": missing " + key);
  }
  if (!Number.isSafeInteger(record.minReviews) || record.minReviews < 0) {
    throw new Error(label + ": minReviews must be a non-negative integer");
  }
}

function identifier(value) {
  return typeof value === "string" && value.length > 0 &&
    value === value.trim() && !/[\x00-\x1f\x7f]/u.test(value);
}

function names(values, label) {
  if (!Array.isArray(values) || !values.every(identifier) ||
      new Set(values).size !== values.length) {
    throw new Error(label + " must be an array of unique, non-blank names");
  }
}

const union = (a, b) => [...new Set([...a, ...b])].sort();

export function resolve(base, repo) {
  fields(base, "baseline", ["name", "version", "branch", "minReviews",
    "requiredChecks", "protectedEnvironments"]);
  fields(repo, "manifest", ["repository", "baseline", "minReviews",
    "additionalChecks", "additionalEnvironments"]);
  if (!identifier(base.name) || base.name.includes("@") ||
      !identifier(base.version) || !/^\d+\.\d+\.\d+$/.test(base.version) ||
      repo.baseline !== base.name + "@" + base.version) {
    throw new Error("Expected an exact baseline name and version match");
  }
  if (!identifier(repo.repository) || !identifier(base.branch)) {
    throw new Error("Missing repository or branch identity");
  }
  names(base.requiredChecks, "requiredChecks");
  names(base.protectedEnvironments, "protectedEnvironments");
  names(repo.additionalChecks, "additionalChecks");
  names(repo.additionalEnvironments, "additionalEnvironments");
  return {
    repository: repo.repository,
    branch: base.branch,
    minReviews: Math.max(base.minReviews, repo.minReviews),
    requiredChecks: union(base.requiredChecks, repo.additionalChecks),
    protectedEnvironments: union(base.protectedEnvironments, repo.additionalEnvironments),
  };
}

export function plan(base, repo, actual) {
  const expected = resolve(base, repo);
  fields(actual, "snapshot", Object.keys(expected));
  for (const key of ["repository", "branch"]) {
    if (expected[key] !== actual[key]) throw new Error("Snapshot mismatch: " + key);
  }
  const changes = [];
  if (actual.minReviews < expected.minReviews) {
    changes.push({ field: "minReviews", from: actual.minReviews, to: expected.minReviews });
  }
  for (const field of ["requiredChecks", "protectedEnvironments"]) {
    names(actual[field], "snapshot." + field);
    const add = expected[field].filter(name => !actual[field].includes(name));
    if (add.length) changes.push({ field, add });
  }
  return { expected, changes };
}
