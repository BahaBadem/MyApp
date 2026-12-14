import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { copy } from "../src/i18n.ts";
import { decodeState, defaultState, validStory } from "../src/state/model.ts";
import { emptyPlaceFilters } from "../src/utils/placeFilters.ts";
import { reconcileOpenContent } from "../src/state/contentSync.ts";

const source = readFileSync(new URL("../src/state/GezginContext.tsx", import.meta.url), "utf8") + "\nexport { useGezginStore };\n";
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React } }).outputText;
const emptySaved = () => ({ blogs: [], activities: [], places: [] });
const place = { id: "moda", districtId: "kadikoy", name: "Moda", image: "old-photo", categoryIds: ["coast"] };
const article = { id: "story", status: "published", authorId: "A", title: { tr: "Yazı", en: "Story" } };
const catalog = { places: [place], districts: [{ id: "kadikoy" }], categories: [{ id: "coast" }], home: {}, contentSources: {}, districtCategoryNotes: {} };

// Minimal hook host executes the production store and effects, without loading native UI.
// Providers are simulated; SQL/RLS and physical-device acceptance remain separate.
async function mountStore(overrides: Record<string, any> = {}) {
  const slots: any[] = [], dependencies: any[] = [], cleanups: any[] = [];
  let index = 0, scheduled = false, disposed = false, current: any;
  let effects: { slot: number; run: () => any }[] = [];
  let listener: (session: any) => void = () => {};
  const data = { emptySaved, loadCatalog: async () => catalog, loadPosts: async () => [article],
    loadProfile: async (id: string) => ({ id, displayName: id, role: "user" }), loadFavorites: async () => emptySaved(), ...overrides };
  const auth = { supabaseConfigured: true, onSessionChange: (callback: typeof listener) => { listener = callback; return () => {}; },
    restoreSession: async () => null, refreshSession: async () => {}, signOut: async () => listener(null) };
  const react = {
    createContext: () => ({}), createElement: () => null,
    useState(initial: any) {
      const slot = index++;
      if (!(slot in slots)) slots[slot] = typeof initial === "function" ? initial() : initial;
      return [slots[slot], (next: any) => {
        const value = typeof next === "function" ? next(slots[slot]) : next;
        if (Object.is(value, slots[slot])) return;
        slots[slot] = value; schedule();
      }];
    },
    useRef(initial: any) { const slot = index++; return slots[slot] ||= { current: initial }; },
    useEffect(run: () => any, deps: any[]) {
      const slot = index++, previous = dependencies[slot];
      if (!previous || deps.some((value, i) => !Object.is(value, previous[i]))) {
        dependencies[slot] = deps; effects.push({ slot, run });
      }
    },
  };
  const exports: any = {};
  runInNewContext(compiled, { exports, setTimeout: () => 1, clearTimeout() {}, setInterval: () => 1, clearInterval() {},
    require(name: string) {
      if (name === "react") return react;
      if (name === "react-native") return { AppState: { currentState: "active", addEventListener: () => ({ remove() {} }) }, Linking: {}, Platform: { OS: "web" } };
      if (name === "../data/catalog") return { ...catalog, initialArticles: [] };
      if (name === "../i18n") return { copy };
      if (name === "../theme") return { palettes: { light: {}, dark: {} } };
      if (name === "./model") return { decodeState, defaultState, validStory };
      if (name === "./storage") return { readState: async () => null, writeState: async () => {} };
      if (name === "../services/supabase") return auth;
      if (name === "../services/sharedData") return data;
      if (name === "../utils/maps") return {};
      if (name === "../utils/placeFilters") return { emptyPlaceFilters };
      if (name === "./contentSync") return { reconcileOpenContent };
      throw new Error(`Unexpected store import: ${name}`);
    },
  });
  function render() {
    if (disposed) return;
    index = 0; current = exports.useGezginStore();
    const pending = effects; effects = [];
    for (const effect of pending) { cleanups[effect.slot]?.(); cleanups[effect.slot] = effect.run(); }
  }
  function schedule() {
    if (scheduled || disposed) return;
    scheduled = true; queueMicrotask(() => { scheduled = false; render(); });
  }
  const settle = async () => { await new Promise<void>((resolve) => setImmediate(resolve)); };
  render(); await settle();
  return { get store() { return current; }, data, settle,
    async account(id: string | null) { listener(id ? { user: { id } } : null); await settle(); },
    dispose() { disposed = true; for (const cleanup of cleanups) if (typeof cleanup === "function") cleanup(); },
  };
}

test("community or account errors keep the public catalogue accessible and a retry recovers", async () => {
  let fail = true;
  const host = await mountStore({ loadPosts: async () => { if (fail) throw new Error("Offline"); return [article]; },
    loadFavorites: async () => { if (fail) throw new Error("Account unavailable"); return emptySaved(); } });
  try {
    assert.equal(host.store.catalogReady, true); assert.equal(host.store.places.length, 1); assert.equal(host.store.networkError, true);
    await host.account("A");
    assert.equal(host.store.profile, null); assert.equal(host.store.places.length, 1);
    fail = false; await host.store.refreshData(); await host.settle();
    assert.equal(host.store.profile.id, "A"); assert.equal(host.store.networkError, false);
  } finally { host.dispose(); }
});

test("late account A data cannot replace account B's profile or favourites", async () => {
  let release: (value: any) => void = () => {};
  const host = await mountStore({ loadProfile: (id: string) => id === "A" ? new Promise((resolve) => { release = resolve; }) : Promise.resolve({ id, displayName: id, role: "user" }),
    loadFavorites: async (id: string) => ({ ...emptySaved(), places: [id] }) });
  try {
    await host.account("A"); await host.account("B");
    assert.equal(host.store.profile.id, "B"); assert.equal(host.store.state.saved.places.join(), "B");
    release({ id: "A", displayName: "A", role: "admin" }); await host.settle();
    assert.equal(host.store.profile.id, "B"); assert.equal(host.store.isAdmin, false); assert.equal(host.store.state.saved.places.join(), "B");
    await host.account(null);
    assert.equal(host.store.profile, null); assert.equal(host.store.state.saved.places.length, 0);
  } finally { host.dispose(); }
});

test("refresh updates open place details, closes inaccessible articles and preserves discovery filters", async () => {
  const host = await mountStore();
  try {
    host.store.setPlaceFilters({ ...emptyPlaceFilters(), query: "Moda", districtIds: ["kadikoy"] });
    host.store.setSheet({ type: "place", value: place }); await host.settle();
    host.data.loadCatalog = async () => ({ ...catalog, places: [{ ...place, image: "new-photo" }] });
    await host.store.refreshData(); await host.settle();
    assert.equal(host.store.sheet.value.image, "new-photo");
    host.store.setSheet({ type: "article", value: article }); await host.settle();
    host.data.loadPosts = async () => [];
    await host.store.refreshData(); await host.settle();
    assert.equal(host.store.sheet, null);
    assert.equal(host.store.placeFilters.query, "Moda"); assert.equal(host.store.placeFilters.districtIds.join(), "kadikoy");
  } finally { host.dispose(); }
});

test("a refreshed role revocation closes the content editor and removes admin controls", async () => {
  let role = "admin";
  const host = await mountStore({ loadProfile: async (id: string) => ({ id, displayName: id, role }) });
  try {
    await host.account("A"); assert.equal(host.store.isAdmin, true);
    host.store.setSheet({ type: "editContent", target: "home" }); await host.settle();
    role = "user"; await host.store.refreshData(); await host.settle();
    assert.equal(host.store.isAdmin, false); assert.equal(host.store.sheet, null);
  } finally { host.dispose(); }
});
