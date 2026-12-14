import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { AppState, Linking, Platform } from "react-native";
import * as bundled from "../data/catalog";
import type { Article, Place } from "../data/catalog";
import { copy } from "../i18n";
import { palettes } from "../theme";
import { decodeState, defaultState, validStory, type SaveKind } from "./model";
import { readState, writeState } from "./storage";
import * as auth from "../services/supabase";
import * as data from "../services/sharedData";
import type { Catalog, HomeContent, Profile } from "../services/dataTypes";
import { launchExternalMap } from "../utils/maps";
import { emptyPlaceFilters, type PlaceFilters } from "../utils/placeFilters";
import { reconcileOpenContent } from "./contentSync";

export type Tab = "home" | "districts" | "community" | "saved" | "settings";
export type Detail = { type: "district" | "category"; id: string } | null;
export type Sheet =
  | { type: "place"; value: Place } | { type: "article"; value: Article }
  | { type: "auth" } | { type: "write"; article?: Article }
  | { type: "editContent"; target: "home" | "district" | "place"; id?: string }
  | { type: "info"; title: string; body: string } | { type: "credits" } | null;
type Pending = { type: "save"; kind: SaveKind; id: string } | { type: "write" } | null;
const previewHome: HomeContent = {
  greeting: { tr: copy.tr.greeting, en: copy.en.greeting }, title: { tr: copy.tr.homeTitle, en: copy.en.homeTitle },
  subtitle: { tr: copy.tr.homeSubtitle, en: copy.en.homeSubtitle },
  activity_title: { tr: copy.tr.activityTitle, en: copy.en.activityTitle },
  activity_subtitle: { tr: copy.tr.activitySubtitle, en: copy.en.activitySubtitle },
  activity_button: { tr: copy.tr.activityButton, en: copy.en.activityButton },
  district_id: "kadikoy", category_id: "cycling",
};
const previewCatalog: Catalog = { categories: bundled.categories, districts: bundled.districts, places: bundled.places,
  contentSources: bundled.contentSources, districtCategoryNotes: bundled.districtCategoryNotes, home: previewHome };

function useGezginStore() {
  const [state, setState] = useState(defaultState);
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<auth.AuthSession | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [catalog, setCatalog] = useState<Catalog | null>(auth.supabaseConfigured ? null : previewCatalog);
  const [allPosts, setAllPosts] = useState<Article[]>(auth.supabaseConfigured ? [] : bundled.initialArticles);
  const [networkError, setNetworkError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>("home");
  const [detail, setDetail] = useState<Detail>(null);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [collection, setCollection] = useState<SaveKind | null>(null);
  const [toast, setToast] = useState("");
  const [placeFilters, setPlaceFilters] = useState<PlaceFilters>(emptyPlaceFilters);
  const [discoveryView, setDiscoveryView] = useState<"areas" | "list" | "map">("areas");
  const pending = useRef<Pending>(null);
  const identity = useRef<string | null>(null);
  const revision = useRef(0);
  const syncRevision = useRef(0);
  const operations = useRef(new Set<string>());
  const writeQueue = useRef(Promise.resolve());
  const language = state.language;
  const colors = palettes[state.dark ? "dark" : "light"];
  const t = copy[language];
  const isAdmin = profile?.role === "admin";
  const articles = allPosts.filter((p) => !p.status || p.status === "published");
  const ownArticles = profile ? allPosts.filter((p) => p.authorId === profile.id) : [];
  const pendingArticles = isAdmin ? allPosts.filter((p) => p.status === "pending") : [];

  function acceptSession(next: auth.AuthSession | null) {
    const nextId = next?.user.id || null;
    if (identity.current !== nextId) {
      identity.current = nextId; revision.current++; syncRevision.current++;
      setProfile(null); setCollection(null); setSheet(null);
      setAllPosts((prev) => prev.filter((p) => p.status === "published"));
      setState((prev) => ({ ...prev, demoName: null, saved: data.emptySaved(), userArticles: [] }));
    }
    setSession(next);
  }
  useEffect(() => {
    let active = true;
    const unsubscribe = auth.onSessionChange((next) => { if (active) acceptSession(next); });
    (async () => {
      try {
        const prefs = decodeState(await readState());
        if (active) setState({ ...prefs, demoName: null, saved: data.emptySaved(), userArticles: [] });
      } catch { if (active) setToast(copy.tr.storageError); }
      try {
        const restored = await auth.restoreSession();
        if (active) acceptSession(restored);
      } catch { if (active) setNetworkError(true); }
      if (active) setReady(true);
    })();
    return () => { active = false; unsubscribe(); };
  }, []);
  useEffect(() => {
    if (!ready) return;
    // Only device preferences survive here. Private content belongs to the server account.
    const snapshot = JSON.stringify({ ...defaultState, language: state.language, dark: state.dark });
    writeQueue.current = writeQueue.current.then(() => writeState(snapshot)).catch(() => setToast(t.storageError));
  }, [state.language, state.dark, ready]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 5500);
    return () => clearTimeout(timer);
  }, [toast]);

  async function refreshData() {
    if (!auth.supabaseConfigured) return;
    const owner = identity.current; const requestId = ++syncRevision.current;
    setLoading(true);
    try {
      const [catalogResult, postsResult, accountResult] = await Promise.allSettled([
        data.loadCatalog(), data.loadPosts(), owner ? Promise.all([data.loadProfile(owner), data.loadFavorites(owner)]) : Promise.resolve(null),
      ]);
      if (requestId !== syncRevision.current || owner !== identity.current) return;
      // Reading the public catalogue must remain possible if account/community loading fails.
      if (catalogResult.status === "fulfilled") setCatalog(catalogResult.value);
      if (postsResult.status === "fulfilled") setAllPosts(postsResult.value);
      if (accountResult.status === "fulfilled") {
        const [nextProfile, saved] = accountResult.value || [null, data.emptySaved()];
        setProfile(nextProfile);
        setState((prev) => ({ ...prev, demoName: nextProfile?.displayName || null, saved }));
      }
      setSheet((prev) => reconcileOpenContent(prev, {
        catalog: catalogResult.status === "fulfilled" ? catalogResult.value : undefined,
        articles: postsResult.status === "fulfilled" ? postsResult.value : undefined,
        canEditContent: accountResult.status === "fulfilled" ? accountResult.value?.[0].role === "admin" : undefined,
      }));
      setNetworkError([catalogResult, postsResult, accountResult].some((result) => result.status === "rejected"));
    } catch {
      if (requestId === syncRevision.current) setNetworkError(true);
    } finally { if (requestId === syncRevision.current) setLoading(false); }
  }
  useEffect(() => { if (ready) void refreshData(); }, [ready, session?.user.id, tab]);
  useEffect(() => {
    if (!ready) return;
    const listener = AppState.addEventListener("change", (value) => {
      if (value === "active") void refreshData();
    });
    const timer = setInterval(() => {
      if (AppState.currentState === "active") void auth.refreshSession().catch(() => setNetworkError(true));
    }, 30000);
    return () => { listener.remove(); clearInterval(timer); };
  }, [ready]);
  useEffect(() => {
    if (!profile || !pending.current) return;
    const action = pending.current; pending.current = null;
    if (action.type === "write") setSheet({ type: "write" });
    else { setSheet(null); void toggleSave(action.kind, action.id); }
  }, [profile?.id]);

  function navigate(next: Tab) { setTab(next); setDetail(null); setCollection(null); }
  function closeSheet() { setSheet(null); pending.current = null; }
  function openAuth() { pending.current = null; setSheet({ type: "auth" }); }
  async function authenticate(email: string, password: string, name?: string) {
    const next = name === undefined ? await auth.signIn(email, password) : await auth.signUp(email, password, name);
    if (!next) return false;
    // Session listener loads the account and resumes the pending action.
    return true;
  }
  async function run(key: string, action: () => Promise<void>, success?: string) {
    if (operations.current.has(key)) return false;
    operations.current.add(key);
    const originalRevision = revision.current;
    try {
      await action();
      if (originalRevision !== revision.current) return false;
      await refreshData();
      if (originalRevision !== revision.current) return false;
      if (success) setToast(success);
      return true;
    } catch { if (originalRevision === revision.current) setToast(t.serviceError); return false; }
    finally { operations.current.delete(key); }
  }
  async function toggleSave(kind: SaveKind, id: string) {
    if (!profile) { pending.current = { type: "save", kind, id }; setSheet({ type: "auth" }); return; }
    const alreadySaved = state.saved[kind].includes(id);
    const owner = profile.id;
    await run(`favorite:${kind}:${id}`, () => data.setFavorite(owner, kind, id, !alreadySaved), alreadySaved ? t.removedToast : t.savedToast);
  }
  function createStory() {
    if (!profile) { pending.current = { type: "write" }; setSheet({ type: "auth" }); }
    else setSheet({ type: "write" });
  }
  async function logout() {
    pending.current = null;
    try { await auth.signOut(); setToast(t.signedOut); }
    catch { setToast(t.storageError); }
  }
  async function publishStory(title: string, body: string, districtIds: string[], categoryIds: string[], editingId?: string) {
    if (!profile) { openAuth(); return false; }
    if (!validStory(title, body, districtIds, categoryIds) || title.trim().length > 100 || body.trim().length > 6000) return false;
    const image = catalog?.districts.find((d) => d.id === districtIds[0])?.image || catalog?.districts[0]?.image;
    if (!image) return false;
    const success = await run("submit-post", () => data.submitPost(profile, title, body, districtIds, categoryIds, language, image, editingId), t.published);
    if (success) { setSheet(null); navigate("community"); }
    return success;
  }
  async function deleteStory(article: Article) {
    if (!profile || article.authorId !== profile.id) return;
    if (await run(`post:${article.id}`, () => data.removePost(article.id), t.deletedStory)) setSheet(null);
  }
  async function moderate(article: Article, status: "published" | "rejected" | "removed") {
    if (!isAdmin || !["pending", "published"].includes(article.status || "")) return;
    if (await run(`post:${article.id}`, () => data.moderatePost(article.id, article.status as "pending" | "published", status), t.moderated)) setSheet(null);
  }
  async function saveContent(target: "home" | "district" | "place", id: string | undefined, values: Record<string, unknown>) {
    if (!isAdmin) return false;
    const table = target === "home" ? "home_content" : target === "district" ? "districts" : "places";
    const success = await run(`content:${target}:${id}`, () => data.updateContent(table, target === "home" ? true : id!, values), t.contentUpdated);
    if (success) setSheet(null);
    return success;
  }
  async function openMap(place: Place, directions = false) {
    const result = await launchExternalMap(place, Platform.OS, (url) => Linking.openURL(url), directions);
    if (result === "missing") setToast(language === "tr" ? "Bu yerin konum bilgisi henüz eklenmedi." : "This place does not have location information yet.");
    if (result === "failed") setToast(t.mapError);
  }
  return {
    state, setState, ready, colors, language, t, articles, ownArticles, pendingArticles, profile, isAdmin,
    configured: auth.supabaseConfigured, loading, networkError, refreshData,
    categories: catalog?.categories || [], districts: catalog?.districts || [], places: catalog?.places || [],
    contentSources: catalog?.contentSources || {}, districtCategoryNotes: catalog?.districtCategoryNotes || {},
    homeContent: catalog?.home || previewHome, catalogReady: !!catalog,
    tab, detail, setDetail, sheet, setSheet, collection, setCollection, toast, setToast,
    placeFilters, setPlaceFilters, discoveryView, setDiscoveryView,
    navigate, closeSheet, openAuth, toggleSave, createStory, authenticate, logout, publishStory, deleteStory,
    resendSignupEmail: auth.resendSignupEmail, moderate, saveContent, openMap,
  };
}
const Context = createContext<ReturnType<typeof useGezginStore> | null>(null);
export function GezginProvider({ children }: { children: React.ReactNode }) {
  const store = useGezginStore(); return <Context.Provider value={store}>{children}</Context.Provider>;
}
export function useGezgin() {
  const store = useContext(Context); if (!store) throw new Error("GezginProvider is required"); return store;
}
