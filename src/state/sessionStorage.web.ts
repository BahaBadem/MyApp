const key = "gezgin-session-v1";
export async function readSession(): Promise<string | null> { return window.localStorage.getItem(key); }
export async function writeSession(value: string | null): Promise<void> {
  if (value === null) window.localStorage.removeItem(key);
  else window.localStorage.setItem(key, value);
}
