import { readSession, writeSession } from "../state/sessionStorage";

const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, "");
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
export const supabaseConfigured = !!url && /^https:\/\//.test(url) && !url.includes("YOUR_PROJECT")
  && !!key && key.startsWith("sb_publishable_") && !key.includes("REPLACE_ME");
export type AuthSession = {
  access_token: string; refresh_token: string; expires_at: number;
  user: { id: string; email?: string };
};
let session: AuthSession | null = null;
let epoch = 0;
let authOperation = 0;
let refreshing: Promise<AuthSession | null> | null = null;
let persistence = Promise.resolve();
const listeners = new Set<(session: AuthSession | null) => void>();
export class ServiceError extends Error {
  constructor(public code: string, public status = 0) { super(code); }
}
function confirmationPath(path: string) {
  const redirect = process.env.EXPO_PUBLIC_AUTH_REDIRECT_URL?.trim();
  if (!redirect) return path;
  let target: URL;
  try { target = new URL(redirect); }
  catch { throw new ServiceError("INVALID_AUTH_REDIRECT_URL"); }
  if (!["http:", "https:"].includes(target.protocol) || target.username || target.password || target.hash) {
    throw new ServiceError("INVALID_AUTH_REDIRECT_URL");
  }
  return `${path}?${new URLSearchParams({ redirect_to: target.toString() })}`;
}
async function request(path: string, method: string, body?: unknown, token?: string, prefer?: string) {
  if (!supabaseConfigured) throw new ServiceError("NOT_CONFIGURED");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`${url}${path}`, {
      method, signal: controller.signal,
      headers: { apikey: key!, "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(prefer ? { Prefer: prefer } : {}) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;
    if (!response.ok) throw new ServiceError(data?.error_code || data?.code || `HTTP_${response.status}`, response.status);
    return data;
  } finally { clearTimeout(timeout); }
}
async function commit(value: AuthSession | null) {
  session = value; epoch++;
  persistence = persistence.catch(() => {}).then(() => writeSession(value ? JSON.stringify(value) : null));
  for (const listener of listeners) listener(value);
  await persistence;
}
function asSession(data: any): AuthSession | null {
  if (typeof data?.access_token !== "string" || !data.access_token
    || typeof data?.refresh_token !== "string" || !data.refresh_token
    || typeof data?.user?.id !== "string" || !data.user.id) return null;
  const expiresAt = data.expires_at ?? (typeof data.expires_in === "number"
    ? Math.floor(Date.now() / 1000) + data.expires_in : NaN);
  if (!Number.isFinite(expiresAt)) return null;
  return { access_token: data.access_token, refresh_token: data.refresh_token,
    expires_at: expiresAt,
    user: { id: data.user.id, email: data.user.email } };
}
export function onSessionChange(listener: (value: AuthSession | null) => void) {
  listeners.add(listener); return () => { listeners.delete(listener); };
}
export async function restoreSession() {
  if (!supabaseConfigured) return null;
  const operation = authOperation; const readEpoch = epoch;
  const raw = await readSession();
  // A delayed disk read must never restore credentials after logout or a new login.
  if (operation !== authOperation || readEpoch !== epoch) return session;
  let stored: AuthSession | null = null;
  try {
    stored = raw ? asSession(JSON.parse(raw)) : null;
  } catch { /* Clear malformed credentials below. */ }
  if (!stored) {
    if (raw) await commit(null);
    return null;
  }
  session = stored; epoch++;
  await refreshSession();
  if (!session) return null;
  const currentEpoch = epoch;
  try {
    const user = await request("/auth/v1/user", "GET", undefined, session.access_token);
    if (currentEpoch === epoch && user.id === session.user.id) return session;
    if (currentEpoch === epoch) await commit(null);
  } catch (error) {
    if (error instanceof ServiceError && [401, 403].includes(error.status) && currentEpoch === epoch) await commit(null);
    else throw error;
  }
  return null;
}
export async function refreshSession(force = false): Promise<AuthSession | null> {
  if (!session || (!force && session.expires_at > Date.now() / 1000 + 60)) return session;
  if (refreshing) return refreshing;
  const previous = session; const currentEpoch = epoch;
  refreshing = (async () => {
    try {
      const data = await request("/auth/v1/token?grant_type=refresh_token", "POST", { refresh_token: previous.refresh_token });
      const next = asSession(data);
      if (!next) throw new ServiceError("INVALID_SESSION");
      if (currentEpoch === epoch) await commit(next);
    } catch (error) {
      if (error instanceof ServiceError && [400, 401, 403].includes(error.status) && currentEpoch === epoch) await commit(null);
      else throw error;
    }
    return session;
  })().finally(() => { refreshing = null; });
  return refreshing;
}
export async function signIn(email: string, password: string) {
  const operation = ++authOperation;
  const data = await request("/auth/v1/token?grant_type=password", "POST", { email: email.trim(), password });
  if (operation !== authOperation) throw new ServiceError("SESSION_CHANGED");
  const next = asSession(data);
  if (!next) throw new ServiceError("INVALID_SESSION");
  await commit(next); return next;
}
export async function signUp(email: string, password: string, displayName: string) {
  const operation = ++authOperation;
  const data = await request(confirmationPath("/auth/v1/signup"), "POST", { email: email.trim(), password, data: { display_name: displayName.trim() } });
  if (operation !== authOperation) throw new ServiceError("SESSION_CHANGED");
  const next = asSession(data);
  if (next) await commit(next);
  return next;
}
export async function resendSignupEmail(email: string) {
  await request(confirmationPath("/auth/v1/resend"), "POST", { type: "signup", email: email.trim() });
}
export async function signOut() {
  authOperation++;
  const previous = session;
  try { await commit(null); }
  finally {
    if (previous) {
      try { await request("/auth/v1/logout?scope=local", "POST", undefined, previous.access_token); }
      catch { /* Device credentials are removed; server tokens expire normally. */ }
    }
  }
}
type RestOptions = { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: unknown; query?: Record<string, string>; single?: boolean };
export async function rest<T>(table: string, options: RestOptions = {}): Promise<T> {
  const { method = "GET", body, query = {}, single = false } = options;
  const owner = session?.user.id || null;
  await refreshSession();
  if (owner !== (session?.user.id || null)) throw new ServiceError("SESSION_CHANGED");
  const path = `/rest/v1/${table}?${new URLSearchParams({ select: "*", ...query })}`;
  let data;
  try { data = await request(path, method, body, session?.access_token, method === "GET" ? undefined : "return=representation"); }
  catch (error) {
    if (!(error instanceof ServiceError) || error.status !== 401 || !session) throw error;
    if (owner !== session.user.id) throw new ServiceError("SESSION_CHANGED");
    await refreshSession(true);
    if (!session) throw new ServiceError("SESSION_EXPIRED");
    if (owner !== session.user.id) throw new ServiceError("SESSION_CHANGED");
    data = await request(path, method, body, session.access_token, method === "GET" ? undefined : "return=representation");
  }
  if (single) {
    if (!Array.isArray(data) || data.length !== 1) throw new ServiceError("ROW_NOT_FOUND");
    return data[0] as T;
  }
  return data as T;
}
