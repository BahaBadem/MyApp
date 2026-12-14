import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import ts from "typescript";

async function nativeStorage(write: () => Promise<void>) {
  const id = `native-storage-${Math.random()}`;
  (globalThis as any)[id] = { Paths: { document: "test-sandbox" }, File: class {
    exists = true;
    write = write;
  } };
  const source = readFileSync(new URL("../src/state/sessionStorage.ts", import.meta.url), "utf8")
    .replace('import { File, Paths } from "expo-file-system";', `const { File, Paths } = globalThis[${JSON.stringify(id)}];`);
  const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
  const api = await import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);
  return { api, dispose: () => { delete (globalThis as any)[id]; } };
}

test("native sign-in persistence only finishes after the file write completes", async () => {
  let finish!: () => void;
  let complete = false;
  const c = await nativeStorage(() => new Promise<void>((resolve) => { finish = resolve; }));
  try {
    const pending = c.api.writeSession("session-tokens").then(() => { complete = true; });
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(complete, false);
    finish();
    await pending;
    assert.equal(complete, true);
  } finally { c.dispose(); }
});

test("native session write failures reach the caller", async () => {
  const c = await nativeStorage(async () => { throw new Error("disk-full"); });
  try { await assert.rejects(c.api.writeSession("session-tokens"), /disk-full/); }
  finally { c.dispose(); }
});
