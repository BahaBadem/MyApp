import { File, Paths } from "expo-file-system";
// App sandbox storage, separate from preferences. Never stores a password.
const file = () => new File(Paths.document, "gezgin-session-v1.json");
export async function readSession(): Promise<string | null> {
  const source = file(); return source.exists ? await source.text() : null;
}
export async function writeSession(value: string | null): Promise<void> {
  const target = file();
  if (value === null) { if (target.exists) target.delete(); return; }
  if (!target.exists) target.create();
  await target.write(value);
}
