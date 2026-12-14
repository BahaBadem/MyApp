import ts from "typescript";
import { mkdtemp, readFile, writeFile, rm, mkdir, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = new URL("../", import.meta.url);
const temp = await mkdtemp(join(tmpdir(), "gezgin-seed-"));
try {
  const dataFiles = (await readdir(new URL("src/data/", root))).filter((name) => name.endsWith(".ts")).map((name) => name.slice(0, -3));
  for (const name of dataFiles) {
    const source = await readFile(new URL(`src/data/${name}.ts`, root), "utf8");
    const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText
      .replace(/from "\.\/(\w+)(?:\.ts)?"/g, 'from "./$1.mjs"');
    await writeFile(join(temp, `${name}.mjs`), js);
  }
  const catalog = await import(pathToFileURL(join(temp, "catalog.mjs")));
  const { categories, districts, places, contentSources, districtCategoryNotes, initialArticles } = catalog;
  const q = (value) => value === null ? "null" : typeof value === "number" || typeof value === "boolean" ? String(value)
    : typeof value === "object" ? `'${JSON.stringify(value).replaceAll("'", "''")}'::jsonb` : `'${value.replaceAll("'", "''")}'`;
  const array = (value) => `array[${value.map(q).join(",")}]::text[]`;
  const rows = ["-- Generated from src/data; safe to re-run without overwriting admin edits.", "begin;"];
  function insert(table, data, arrayKeys = []) {
    for (const row of data) rows.push(`insert into public.${table} (${Object.keys(row).join(",")}) values (${Object.entries(row).map(([k,v]) => arrayKeys.includes(k) ? array(v) : q(v)).join(",")}) on conflict do nothing;`);
  }
  insert("cities", [{ id: "istanbul", name: "İstanbul", description: { tr: "İstanbul'u birlikte keşfet.", en: "Discover Istanbul together." } }]);
  insert("districts", districts.map(({ id, name, subtitle, description, image, color }, i) => ({ id, city_id: "istanbul", name, subtitle, description, image, color, sort_order: i })));
  insert("categories", categories.map((c, i) => ({ ...c, sort_order: i })));
  insert("content_sources", Object.entries(contentSources).map(([id, s]) => ({ id, ...s })));
  insert("places", places.map((p) => ({ id: p.id, district_id: p.districtId, name: p.name, description: p.description, note: p.note, latitude: p.latitude, longitude: p.longitude, coordinate_accuracy: p.coordinateAccuracy, checked_at: p.checkedAt, image: p.image })));
  insert("place_categories", places.flatMap((p) => p.categoryIds.map((id) => ({ place_id: p.id, category_id: id, activity: p.activities[id] }))));
  insert("place_sources", places.flatMap((p) => p.sourceIds.map((id) => ({ place_id: p.id, source_id: id }))));
  insert("district_category_notes", Object.entries(districtCategoryNotes).flatMap(([district_id, values]) => Object.entries(values).map(([category_id, note]) => ({ district_id, category_id, note }))));
  insert("home_content", [{ id: true,
    greeting: { tr: "AYNI ŞEHİR. YENİ KEŞİFLER.", en: "SAME CITY. NEW DISCOVERIES." },
    title: { tr: "İstanbul seni bekliyor.", en: "Istanbul is waiting for you." },
    subtitle: { tr: "Yeni bir sokak, küçük bir mola, güzel bir keşif.", en: "A new street, a little pause, a lovely discovery." },
    activity_title: { tr: "İki teker,\nbir sürü keşif.", en: "Two wheels,\nendless discoveries." },
    activity_subtitle: { tr: "Şehre bir de bisikletin üzerinden bak.", en: "See the city from a bicycle seat." },
    activity_button: { tr: "Bisiklet noktaları", en: "Cycling spots" }, district_id: "kadikoy", category_id: "cycling" }]);
  insert("posts", initialArticles.map((p) => ({ id: p.id, author_id: null, author_name: p.author, title: p.title, body: p.body, original_language: p.language || "tr", district_ids: p.districtIds, category_ids: p.categoryIds, image: p.image, status: "published", published_at: "2026-12-03T00:00:00Z" })), ["district_ids", "category_ids"]);
  rows.push("commit;", "");
  await writeFile(new URL("supabase/seed.sql", root), rows.join("\n"));
  await mkdir(new URL("build/", root), { recursive: true });
  const names = (await readdir(new URL("supabase/migrations/", root))).filter((name) => name.endsWith(".sql")).sort();
  const migration = (await Promise.all(names.map((name) => readFile(new URL(`supabase/migrations/${name}`, root), "utf8")))).join("\n");
  await writeFile(new URL("build/supabase-setup.sql", root), `${migration}\n${rows.join("\n")}\n-- Dosyanin tamami calistiysa asagidaki sonuc gorunur.\nselect 'GEZGIN_KURULUM_TAMAMLANDI' as sonuc;\n`);
  console.log(`Prepared schema + seed: ${districts.length} districts, ${places.length} places, ${places.reduce((n,p) => n+p.categoryIds.length,0)} activities. SQL: build/supabase-setup.sql`);
} finally { await rm(temp, { recursive: true, force: true }); }
