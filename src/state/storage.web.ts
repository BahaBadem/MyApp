const key = "gezgin-prototype-v1";
export async function readState(): Promise<string | null> {
  return window.localStorage.getItem(key);
}
export async function writeState(value: string): Promise<void> {
  window.localStorage.setItem(key, value);
}
