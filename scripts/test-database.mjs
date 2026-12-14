import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const url = process.env.GEZGIN_TEST_DATABASE_URL;
if (!url) {
  console.error("GEZGIN_TEST_DATABASE_URL is required. Use a test database with the migration and seed applied; every fixture is rolled back.");
  process.exit(1);
}
const result = spawnSync("psql", ["-X", "-v", "ON_ERROR_STOP=1"], {
  input: readFileSync(new URL("../supabase/tests/access_rules.sql", import.meta.url)),
  env: { ...process.env, PGDATABASE: url }, encoding: "utf8",
});
if (result.error) console.error("psql could not be started.");
if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);
process.exit(result.status ?? 1);
