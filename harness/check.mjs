import { readFileSync } from "node:fs";
import { plan } from "./policy.mjs";

const paths = process.argv.slice(2);
try {
  if (paths.length !== 3) {
    throw new Error("Usage: node harness/check.mjs BASELINE MANIFEST SNAPSHOT");
  }
  const inputs = paths.map(path => JSON.parse(readFileSync(path, "utf8")));
  const result = plan(...inputs);
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = result.changes.length ? 1 : 0;
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
