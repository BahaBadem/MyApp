import { File, Paths } from "expo-file-system";

const file = () => new File(Paths.document, "gezgin-prototype-v1.json");
export async function readState(): Promise<string | null> {
  const source = file();
  return source.exists ? await source.text() : null;
}
export async function writeState(value: string): Promise<void> {
  const target = file();
  if (!target.exists) target.create();
  await target.write(value);
}
