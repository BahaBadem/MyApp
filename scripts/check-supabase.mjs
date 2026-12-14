const base = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, "");
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
if (!base || !key?.startsWith("sb_publishable_")) {
  console.error("Supabase Project URL ve publishable key .env dosyasında tanımlanmalı.");
  process.exit(1);
}
const checks = ["auth", "districts", "categories", "places", "place_categories", "home_content", "posts"];
let failed = false;
let networkFailure = false;
let missingSchema = false;
await Promise.all(checks.map(async (name) => {
  const path = name === "auth" ? "/auth/v1/settings" : `/rest/v1/${name}?select=*&limit=1`;
  try {
    const response = await fetch(base + path, {
      headers: { apikey: key, Prefer: "count=exact" },
      signal: AbortSignal.timeout(15000),
    });
    const data = await response.json();
    if (!response.ok) {
      failed = true;
      if (data.code === "PGRST205" || data.code === "42P01") missingSchema = true;
      console.error(`${name}: HTTP ${response.status}, ${data.code || "istek başarısız"}`);
    } else if (name === "auth") {
      console.log(`Auth: bağlantı başarılı; e-posta ${data.external?.email ? "açık" : "kapalı"}; e-posta onayı ${data.mailer_autoconfirm ? "kapalı" : "açık"}`);
    } else {
      const count = response.headers.get("content-range")?.split("/")[1] || "?";
      console.log(`${name}: erişim başarılı, ${count} kayıt`);
      if (data.length === 0 && name === "home_content") failed = true;
    }
  } catch (error) {
    failed = true; networkFailure = true;
    console.error(`${name}: bağlantı tamamlanamadı (${error.cause?.code || error.name})`);
  }
}));
// Anonymous clients must have no access to account tables or catalogue writes.
const protectedChecks = [
  ...["profiles", "user_roles", "favorites", "moderation_log"].map((name) => ({
    name, path: `/rest/v1/${name}?select=*&limit=1`, method: "GET", body: undefined,
  })),
  { name: "home_content yazma", path: "/rest/v1/home_content?id=eq.false", method: "PATCH",
    body: { title: { tr: "Test", en: "Test" } } },
];
// home_content.id=false cannot exist because of its CHECK constraint. This probe changes no rows.
await Promise.all(protectedChecks.map(async ({ name, path, method, body }) => {
  try {
    const response = await fetch(base + path, {
      method, headers: { apikey: key, "Content-Type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(15000),
    });
    if (![401, 403].includes(response.status)) {
      failed = true;
      console.error(`${name}: beklenmeyen misafir erişimi, HTTP ${response.status}`);
    } else console.log(`${name}: misafir erişimi engellendi`);
  } catch (error) {
    failed = true; networkFailure = true;
    console.error(`${name}: yetki kontrolü tamamlanamadı (${error.cause?.code || error.name})`);
  }
}));
if (networkFailure) console.error("Ağ/DNS bağlantısı kurulamadı; bu sonuç şemanın veya erişim kurallarının hatalı olduğunu göstermez. Ağ erişimi olan terminalde yeniden dene.");
if (missingSchema) console.error("Eksik tablolar var. Yalnızca yeni projede build/supabase-setup.sql uygulanır; mevcut projede eksik migration belirlenir.");
process.exitCode = failed ? 1 : 0;
