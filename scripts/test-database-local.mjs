import { PGlite } from "@electric-sql/pglite";
import { readFile, readdir } from "node:fs/promises";

// Real PostgreSQL SQL/RLS, with a minimal Auth fixture. No network or live data.
// This does not replace Supabase Auth or physical-device acceptance tests.
const root = new URL("../supabase/", import.meta.url);
const db = new PGlite();
try {
  await db.exec(`
    create role anon nologin;
    create role authenticated nologin;
    create role service_role nologin bypassrls;
    create schema auth;
    create table auth.users (
      id uuid primary key, email text,
      raw_user_meta_data jsonb not null default '{}'::jsonb
    );
    create function auth.uid() returns uuid language sql stable as $$
      select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
    $$;
    grant usage on schema public, auth to anon, authenticated, service_role;
    grant execute on function auth.uid() to anon, authenticated, service_role;
  `);
  for (const name of (await readdir(new URL("migrations/", root))).filter((n) => n.endsWith(".sql")).sort()) {
    await db.exec(await readFile(new URL(`migrations/${name}`, root), "utf8"));
  }
  const seed = await readFile(new URL("seed.sql", root), "utf8");
  await db.exec(seed);
  await db.exec(seed); // Repeated setup must not duplicate content or overwrite edits.
  const { rows: [counts] } = await db.query(`select
    (select count(*)::int from public.districts) as districts,
    (select count(*)::int from public.categories) as categories,
    (select count(*)::int from public.places) as places,
    (select count(*)::int from public.place_categories) as activities`);
  if (counts.districts !== 8 || counts.categories !== 9 || counts.places !== 64 || counts.activities !== 175) {
    throw new Error(`Unexpected seed counts: ${JSON.stringify(counts)}`);
  }
  const sql = (await readFile(new URL("tests/access_rules.sql", root), "utf8"))
    .replace(/^\\echo.*$/gm, "");
  await db.exec(sql);
  const { rows: [cleanup] } = await db.query("select count(*)::int as count from auth.users");
  if (cleanup.count !== 0) throw new Error("Policy tests did not roll back fixtures");
  console.log("PASS: schema, repeatable seed (8 areas / 9 categories / 64 places / 175 activities)");
  console.log("PASS: guest, A/B/admin RLS, favourites, moderation, ownership and rollback");
  console.log("Auth is simulated locally; live Supabase and phone tests remain separate.");
} catch (error) {
  console.error(`FAIL: ${error.message}`);
  process.exitCode = 1;
} finally {
  await db.close();
}
