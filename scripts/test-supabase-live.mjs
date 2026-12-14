import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

// Use dedicated test accounts in the named Gezgin project. Credentials stay in
// the ignored .env.acceptance file and are only sent to that project's Auth API.
const base = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, "");
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
if (!base?.startsWith("https://") || !key?.startsWith("sb_publishable_")) {
  console.error("Project URL and publishable key are required in .env.");
  process.exit(1);
}
const accounts = ["A", "B", "ADMIN"].map((name) => ({ name,
  email: process.env[`GEZGIN_TEST_${name}_EMAIL`], password: process.env[`GEZGIN_TEST_${name}_PASSWORD`],
}));
if (accounts.some((a) => !a.email || !a.password)) {
  console.error("Set GEZGIN_TEST_{A,B,ADMIN}_{EMAIL,PASSWORD} in the ignored .env.acceptance file. Use three distinct test accounts.");
  process.exit(1);
}
const sessions = [];
const favorites = [];
const postId = `acceptance-${randomUUID()}`;
let postCreated = false;

async function request(path, token, method = "GET", body) {
  const response = await fetch(base + path, {
    method, signal: AbortSignal.timeout(15000),
    headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=representation",
      ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const raw = await response.text();
  let data;
  try { data = raw ? JSON.parse(raw) : null; } catch { data = null; }
  return { ok: response.ok, status: response.status, data };
}
function successful(result) {
  assert.ok(result.ok, `HTTP ${result.status}: ${result.data?.error_code || result.data?.code || "request failed"}`);
  return result.data;
}
const rows = async (table, token, query = "", method = "GET", body) =>
  successful(await request(`/rest/v1/${table}?select=*${query ? `&${query}` : ""}`, token, method, body));
const invisible = (result) => assert.ok([401, 403].includes(result.status)
  || (result.ok && Array.isArray(result.data) && result.data.length === 0), "Unexpected access to another account's data");
const denied = (result) => assert.ok([400, 401, 403].includes(result.status), "Protected write was accepted");
const postQuery = `id=eq.${postId}`;

try {
  const settings = successful(await request("/auth/v1/settings"));
  assert.equal(settings.external?.email, true, "Email/password provider is disabled");
  for (const account of accounts) {
    const value = successful(await request("/auth/v1/token?grant_type=password", undefined, "POST", {
      email: account.email, password: account.password,
    }));
    assert.ok(value.access_token && value.refresh_token && value.user?.id, "Auth did not return a real session");
    sessions.push(value);
    const user = successful(await request("/auth/v1/user", value.access_token));
    assert.equal(user.id, value.user.id);
  }
  assert.equal(new Set(sessions.map((s) => s.user.id)).size, 3, "Use three distinct accounts");
  const [a, b, admin] = sessions;
  for (const [index, expected] of ["user", "user", "admin"].entries()) {
    const roles = await rows("user_roles", sessions[index].access_token, `user_id=eq.${sessions[index].user.id}`);
    assert.equal(roles[0]?.role, expected, `Account ${accounts[index].name} must have role ${expected}`);
  }
  denied(await request("/auth/v1/token?grant_type=password", undefined, "POST", {
    email: accounts[0].email, password: randomUUID(),
  }));
  const renewed = successful(await request("/auth/v1/token?grant_type=refresh_token", undefined, "POST", { refresh_token: a.refresh_token }));
  assert.equal(renewed.user.id, a.user.id);
  Object.assign(a, renewed);
  console.log("PASS: three real accounts, roles, invalid password, verified identity and token refresh");

  const places = await rows("places");
  const categories = await rows("categories");
  assert.ok(places.length > 0 && categories.length > 0, "Shared catalogue is empty");
  for (const [column, candidates] of [["place_id", places], ["category_id", categories]]) {
    const existing = await rows("favorites", a.access_token);
    const target = candidates.find((row) => !existing.some((favorite) => favorite[column] === row.id));
    assert.ok(target, "Test account A must have at least one unsaved place and activity");
    const id = randomUUID();
    favorites.push(id);
    await rows("favorites", a.access_token, "", "POST", { id, user_id: a.user.id, [column]: target.id });
  }
  const favoriteId = favorites[0];
  assert.equal((await rows("favorites", a.access_token, `id=eq.${favoriteId}`)).length, 1);
  for (const token of [b.access_token, admin.access_token, undefined]) {
    invisible(await request(`/rest/v1/favorites?select=*&user_id=eq.${a.user.id}`, token));
  }
  invisible(await request(`/rest/v1/favorites?id=eq.${favoriteId}`, b.access_token, "DELETE"));
  denied(await request("/rest/v1/favorites", b.access_token, "POST", { user_id: a.user.id, place_id: places[0].id }));
  assert.equal((await rows("favorites", a.access_token, `id=eq.${favoriteId}`)).length, 1);
  console.log("PASS: place/activity favourites persist; user B and admin cannot read or delete A's favourites");

  const image = places[0].image;
  const content = { tr: "Gezgin otomatik kabul testi için geçici bir yürüyüş hikâyesi.", en: "A temporary walking story for the automated Gezgin acceptance test." };
  postCreated = true;
  const created = await rows("posts", a.access_token, "", "POST", { id: postId, author_id: a.user.id,
    author_name: "Test", title: { tr: "Geçici kabul testi", en: "Temporary acceptance test" }, body: content,
    district_ids: [places[0].district_id], category_ids: [categories[0].id], image, status: "pending" });
  assert.equal(created[0].status, "pending");
  for (const token of [b.access_token, undefined]) assert.equal((await rows("posts", token, postQuery)).length, 0);
  denied(await request(`/rest/v1/posts?${postQuery}`, a.access_token, "PATCH", { status: "published" }));
  assert.equal((await rows("posts", admin.access_token, postQuery))[0].status, "pending");
  await rows("posts", admin.access_token, postQuery, "PATCH", { status: "published" });
  assert.equal((await rows("posts", undefined, postQuery))[0].status, "published");
  invisible(await request(`/rest/v1/posts?${postQuery}`, b.access_token, "PATCH", { body: content }));
  invisible(await request(`/rest/v1/posts?${postQuery}`, b.access_token, "DELETE"));
  const blogFavorite = await rows("favorites", b.access_token, "", "POST", { user_id: b.user.id, post_id: postId });
  await rows("posts", a.access_token, postQuery, "PATCH", { body: { tr: `${content.tr} Yeni sürüm.`, en: `${content.en} Revised.` }, status: "pending" });
  assert.equal((await rows("posts", undefined, postQuery)).length, 0);
  await rows("posts", admin.access_token, postQuery, "PATCH", { status: "rejected" });
  await rows("posts", a.access_token, postQuery, "PATCH", { body: content, status: "pending" });
  await rows("posts", admin.access_token, postQuery, "PATCH", { status: "published" });
  await rows("posts", admin.access_token, postQuery, "PATCH", { status: "removed" });
  assert.equal((await rows("posts", b.access_token, postQuery)).length, 0);
  denied(await request(`/rest/v1/posts?${postQuery}`, a.access_token, "PATCH", { body: content, status: "pending" }));
  await rows("posts", a.access_token, postQuery, "DELETE");
  postCreated = false;
  assert.equal((await rows("favorites", b.access_token, `id=eq.${blogFavorite[0].id}`)).length, 0);
  console.log("PASS: submission, approval, cross-account visibility, author isolation, edit/review, rejection, removal and deletion");
  console.log(`Email confirmation: ${settings.mailer_autoconfirm ? "disabled (demo)" : "enabled"}`);
  console.log("API acceptance passed. Physical phones, UI registration and restart checks still need recorded results.");
} catch (error) {
  // Never echo fetch options, sessions, passwords or database error detail.
  console.error(`FAIL: ${error.cause?.code || error.message}`);
  process.exitCode = 1;
} finally {
  const a = sessions[0];
  if (a) {
    if (postCreated) {
      try { successful(await request(`/rest/v1/posts?${postQuery}`, a.access_token, "DELETE")); }
      catch { console.error(`Cleanup failed for test post ${postId}; remove it with the test author account.`); process.exitCode = 1; }
    }
    for (const id of favorites) {
      try { successful(await request(`/rest/v1/favorites?id=eq.${id}`, a.access_token, "DELETE")); }
      catch { console.error(`Cleanup failed for test favourite ${id}.`); process.exitCode = 1; }
    }
  }
  for (const session of sessions) {
    try { successful(await request("/auth/v1/logout?scope=local", session.access_token, "POST")); }
    catch { console.error("Test-session logout failed; retry from the test account."); process.exitCode = 1; }
  }
}
