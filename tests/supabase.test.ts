import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import ts from "typescript";

const originalFetch = globalThis.fetch;
const source = readFileSync(new URL("../src/services/supabase.ts", import.meta.url), "utf8");
async function client(initial: string | null = null, redirect?: string, read?: () => Promise<string | null>) {
  let stored = initial;
  const storageId = `gezgin-test-${Math.random()}`;
  const storage = { readSession: read || (async () => stored), writeSession: async (value: string | null) => { stored = value; } };
  (globalThis as any)[storageId] = storage;
  const prepared = source
    .replace('import { readSession, writeSession } from "../state/sessionStorage";', `const {readSession, writeSession} = globalThis[${JSON.stringify(storageId)}];`)
    .replace('process.env.EXPO_PUBLIC_SUPABASE_URL', '"https://example.supabase.co"')
    .replace('process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY', '"sb_publishable_fixture"')
    .replace('process.env.EXPO_PUBLIC_AUTH_REDIRECT_URL', redirect === undefined ? 'undefined' : JSON.stringify(redirect));
  const js = ts.transpileModule(prepared, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
  const api = await import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);
  return { api, stored: () => stored, dispose: () => { delete (globalThis as any)[storageId]; globalThis.fetch = originalFetch; } };
}
const session = (id = "user-a", expires = Math.floor(Date.now() / 1000) + 3600) => ({ access_token: `access-${id}`, refresh_token: `refresh-${id}`, expires_at: expires, user: { id, email: `${id}@example.com` } });
const response = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status });

test("password is sent only to managed Auth; persistent state contains session tokens only", async () => {
  const c = await client();
  try {
    globalThis.fetch = (async (url, options) => {
      assert.equal(String(url), "https://example.supabase.co/auth/v1/token?grant_type=password");
      assert.deepEqual(JSON.parse(options!.body as string), { email: "user@example.com", password: "unique-test-password" });
      assert.equal((options!.headers as Record<string, string>).apikey, "sb_publishable_fixture");
      return response(session());
    }) as typeof fetch;
    await c.api.signIn(" user@example.com ", "unique-test-password");
    assert.equal(c.stored()!.includes("unique-test-password"), false);
    assert.equal(JSON.parse(c.stored()!).user.id, "user-a");
  } finally { c.dispose(); }
});
test("email confirmation does not create a fake signed-in session", async () => {
  const c = await client();
  try {
    globalThis.fetch = (async () => response({ id: "pending-account", identities: [] })) as typeof fetch;
    assert.equal(await c.api.signUp("new@example.com", "password", "Gezgin"), null);
    assert.equal(c.stored(), null);
  } finally { c.dispose(); }
});
test("concurrent requests share a single token refresh", async () => {
  const c = await client(JSON.stringify(session()));
  let refreshes = 0;
  try {
    globalThis.fetch = (async (url) => {
      if (String(url).includes("grant_type=refresh_token")) {
        refreshes++;
        await new Promise((resolve) => setTimeout(resolve, 1));
        return response(session());
      }
      if (String(url).endsWith("/user")) return response({ id: "user-a" });
      return response([]);
    }) as typeof fetch;
    await c.api.restoreSession();
    await Promise.all([c.api.refreshSession(true), c.api.refreshSession(true)]);
    await Promise.all([c.api.rest("posts"), c.api.rest("favorites")]);
    assert.equal(refreshes, 1);
  } finally { c.dispose(); }
});
test("a revoked refresh token clears persisted access", async () => {
  const c = await client(JSON.stringify(session("user-a", 1)));
  try {
    globalThis.fetch = (async () => response({ error_code: "refresh_token_not_found" }, 400)) as typeof fetch;
    assert.equal(await c.api.restoreSession(), null);
    assert.equal(c.stored(), null);
  } finally { c.dispose(); }
});
test("sign-out wins against an in-flight token refresh", async () => {
  const c = await client(JSON.stringify(session("user-a", 1)));
  let release: ((value: Response) => void) | undefined;
  try {
    globalThis.fetch = (async (url) => {
      if (String(url).includes("refresh_token")) return await new Promise<Response>((resolve) => { release = resolve; });
      return response({});
    }) as typeof fetch;
    const restoring = c.api.restoreSession();
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.ok(release);
    await c.api.signOut();
    release!(response(session()));
    assert.equal(await restoring, null);
    assert.equal(c.stored(), null);
  } finally { c.dispose(); }
});
test("a failed server logout still removes device credentials", async () => {
  const c = await client();
  try {
    globalThis.fetch = (async () => response(session())) as typeof fetch;
    await c.api.signIn("user@example.com", "password");
    globalThis.fetch = (async () => { throw new Error("offline"); }) as typeof fetch;
    await c.api.signOut();
    assert.equal(c.stored(), null);
  } finally { c.dispose(); }
});
test("restored tokens must match the user verified by Auth", async () => {
  const c = await client(JSON.stringify(session()));
  try {
    globalThis.fetch = (async () => response({ id: "different-account" })) as typeof fetch;
    assert.equal(await c.api.restoreSession(), null);
    assert.equal(c.stored(), null);
  } finally { c.dispose(); }
});

test("an expired request cannot be retried with a different account's credentials", async () => {
  const c = await client();
  let release: ((value: Response) => void) | undefined;
  let retried = false;
  try {
    globalThis.fetch = (async () => response(session())) as typeof fetch;
    await c.api.signIn("a@example.com", "password");
    globalThis.fetch = (async (url) => {
      if (String(url).includes("/rest/v1/")) {
        if (release) { retried = true; return response([]); }
        return await new Promise<Response>((resolve) => { release = resolve; });
      }
      return response(session("user-b"));
    }) as typeof fetch;
    const pending = c.api.rest("favorites");
    await new Promise((resolve) => setTimeout(resolve, 0));
    await c.api.signIn("b@example.com", "password");
    release!(response({ code: "PGRST301" }, 401));
    await assert.rejects(pending, /SESSION_CHANGED/);
    assert.equal(retried, false);
    assert.equal(JSON.parse(c.stored()!).user.id, "user-b");
  } finally { c.dispose(); }
});

test("signup sends the configured app return address instead of the default site URL", async () => {
  const c = await client(null, "http://localhost:8081/");
  try {
    globalThis.fetch = (async (url) => {
      const target = new URL(String(url));
      assert.equal(target.pathname, "/auth/v1/signup");
      assert.equal(target.searchParams.get("redirect_to"), "http://localhost:8081/");
      return response({ id: "pending-account" });
    }) as typeof fetch;
    assert.equal(await c.api.signUp("new@example.com", "password", "Gezgin"), null);
    assert.equal(c.stored(), null);
  } finally { c.dispose(); }
});
test("resending confirmation uses the same return address without creating a session", async () => {
  const c = await client(null, "http://localhost:8081/");
  try {
    globalThis.fetch = (async (url, options) => {
      const target = new URL(String(url));
      assert.equal(target.pathname, "/auth/v1/resend");
      assert.equal(target.searchParams.get("redirect_to"), "http://localhost:8081/");
      assert.deepEqual(JSON.parse(options!.body as string), { type: "signup", email: "new@example.com" });
      return response({});
    }) as typeof fetch;
    await c.api.resendSignupEmail(" new@example.com ");
    assert.equal(c.stored(), null);
  } finally { c.dispose(); }
});
test("invalid or credential-bearing return URLs are rejected before contacting Auth", async () => {
  for (const redirect of ["not-a-url", "javascript:alert(1)", "https://name:password@example.com/"]) {
    const c = await client(null, redirect);
    let sent = false;
    try {
      globalThis.fetch = (async () => { sent = true; return response({}); }) as typeof fetch;
      await assert.rejects(c.api.signUp("new@example.com", "password", "Gezgin"), /INVALID_AUTH_REDIRECT_URL/);
      assert.equal(sent, false);
    } finally { c.dispose(); }
  }
});

test("auto-confirmed demo signup immediately adopts the real Auth session", async () => {
  const c = await client(null, "http://localhost:8081/");
  const observed: string[] = [];
  try {
    const unsubscribe = c.api.onSessionChange((value: any) => observed.push(value?.user.id || "signed-out"));
    globalThis.fetch = (async (url) => {
      assert.equal(new URL(String(url)).pathname, "/auth/v1/signup");
      return response(session());
    }) as typeof fetch;
    const result = await c.api.signUp("demo@example.com", "test-password", "Demo User");
    assert.equal(result.user.id, "user-a");
    assert.equal(JSON.parse(c.stored()!).user.id, "user-a");
    assert.deepEqual(observed, ["user-a"]);
    unsubscribe();
  } finally { c.dispose(); }
});

test("logout cancels a login or signup that has not returned yet", async () => {
  for (const action of ["signIn", "signUp"]) {
    const c = await client();
    let release!: (value: Response) => void;
    try {
      globalThis.fetch = (() => new Promise<Response>((resolve) => { release = resolve; })) as typeof fetch;
      const pending = c.api[action]("a@example.com", "test-password", "User A");
      await c.api.signOut();
      release(response(session()));
      await assert.rejects(pending, /SESSION_CHANGED/);
      assert.equal(c.stored(), null);
    } finally { c.dispose(); }
  }
});

test("an older login response cannot replace the newly selected account", async () => {
  const c = await client();
  let release!: (value: Response) => void;
  try {
    globalThis.fetch = (async (_url, options) => {
      if (JSON.parse(options!.body as string).email === "a@example.com") {
        return await new Promise<Response>((resolve) => { release = resolve; });
      }
      return response(session("user-b"));
    }) as typeof fetch;
    const oldLogin = c.api.signIn("a@example.com", "test-password");
    await c.api.signIn("b@example.com", "test-password");
    release(response(session()));
    await assert.rejects(oldLogin, /SESSION_CHANGED/);
    assert.equal(JSON.parse(c.stored()!).user.id, "user-b");
  } finally { c.dispose(); }
});

test("a delayed storage read cannot undo logout or a new account login", async () => {
  for (const loginAgain of [false, true]) {
    let release!: (value: string | null) => void;
    const c = await client(null, undefined, () => new Promise((resolve) => { release = resolve; }));
    let verifications = 0;
    try {
      globalThis.fetch = (async (url) => {
        if (String(url).endsWith("/user")) verifications++;
        return response(session("user-b"));
      }) as typeof fetch;
      const restoring = c.api.restoreSession();
      if (loginAgain) await c.api.signIn("b@example.com", "test-password");
      else await c.api.signOut();
      release(JSON.stringify(session()));
      const result = await restoring;
      assert.equal(result?.user.id ?? null, loginAgain ? "user-b" : null);
      assert.equal(c.stored() ? JSON.parse(c.stored()!).user.id : null, loginAgain ? "user-b" : null);
      assert.equal(verifications, 0);
    } finally { c.dispose(); }
  }
});

test("malformed persisted tokens and banned accounts are removed", async () => {
  for (const stored of ["{broken", JSON.stringify({ ...session(), expires_at: "tomorrow" }), JSON.stringify(session())]) {
    const c = await client(stored);
    try {
      globalThis.fetch = (async () => response({ code: "user_banned" }, 403)) as typeof fetch;
      assert.equal(await c.api.restoreSession(), null);
      assert.equal(c.stored(), null);
    } finally { c.dispose(); }
  }
});
