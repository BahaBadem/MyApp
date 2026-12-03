import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Linking, Platform } from "react-native";
import {
  categories,
  districts,
  images,
  initialArticles,
  type Article,
  type Place,
} from "../data/catalog";
import { copy } from "../i18n";
import { palettes } from "../theme";
import { decodeState, defaultState, toggleId, type SaveKind } from "./model";
import { readState, writeState } from "./storage";

export type Tab = "home" | "districts" | "community" | "saved" | "settings";
export type Detail = { type: "district" | "category"; id: string } | null;
export type Sheet =
  | { type: "place"; value: Place }
  | { type: "article"; value: Article }
  | { type: "auth" }
  | { type: "write"; article?: Article }
  | { type: "info"; title: string; body: string }
  | { type: "credits" }
  | null;
type Pending =
  | { type: "save"; kind: SaveKind; id: string }
  | { type: "write" }
  | null;

function useGezginStore() {
  const [state, setState] = useState(defaultState);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("home");
  const [detail, setDetail] = useState<Detail>(null);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [collection, setCollection] = useState<SaveKind | null>(null);
  const [toast, setToast] = useState("");
  const pending = useRef<Pending>(null);
  const writeQueue = useRef(Promise.resolve());
  const language = state.language;
  const colors = palettes[state.dark ? "dark" : "light"];
  const t = copy[language];
  const articles = [...state.userArticles, ...initialArticles];

  useEffect(() => {
    let active = true;
    readState()
      .then((value) => {
        if (active) setState(decodeState(value));
      })
      .catch(() => {
        if (active) setToast(copy.tr.storageError);
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!ready) return;
    const snapshot = JSON.stringify(state);
    writeQueue.current = writeQueue.current
      .then(() => writeState(snapshot))
      .catch(() => setToast(t.storageError));
  }, [state, ready]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  function navigate(next: Tab) {
    setTab(next);
    setDetail(null);
    setCollection(null);
  }
  function closeSheet() {
    setSheet(null);
    pending.current = null;
  }
  function openAuth() {
    pending.current = null;
    setSheet({ type: "auth" });
  }
  function toggleSave(kind: SaveKind, id: string) {
    if (!state.demoName) {
      pending.current = { type: "save", kind, id };
      setSheet({ type: "auth" });
      return;
    }
    const alreadySaved = state.saved[kind].includes(id);
    setState((prev) => ({
      ...prev,
      saved: { ...prev.saved, [kind]: toggleId(prev.saved[kind], id) },
    }));
    setToast(alreadySaved ? t.removedToast : t.savedToast);
  }
  function createStory() {
    if (!state.demoName) {
      pending.current = { type: "write" };
      setSheet({ type: "auth" });
    } else setSheet({ type: "write" });
  }
  function completeDemo(name: string) {
    const action = pending.current;
    pending.current = null;
    setState((prev) => ({
      ...prev,
      demoName: name.trim(),
      saved:
        action?.type === "save"
          ? {
              ...prev.saved,
              [action.kind]: toggleId(prev.saved[action.kind], action.id),
            }
          : prev.saved,
    }));
    setSheet(action?.type === "write" ? { type: "write" } : null);
    if (action?.type === "save") setToast(t.savedToast);
  }
  function logout() {
    setState((prev) => ({ ...prev, demoName: null }));
    setToast(t.signedOut);
  }
  function publishStory(
    title: string,
    body: string,
    districtIds: string[],
    categoryIds: string[],
    editingId?: string,
  ) {
    if (!state.demoName) {
      openAuth();
      return;
    }
    const existing = state.userArticles.find(
      (a) => a.id === editingId && a.author === state.demoName,
    );
    const name = state.demoName;
    const article: Article = {
      id:
        existing?.id ||
        `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: { tr: title.trim(), en: title.trim() },
      excerpt: { tr: body.trim().slice(0, 110), en: body.trim().slice(0, 110) },
      body: { tr: body.trim(), en: body.trim() },
      author: name,
      initials: name
        .split(" ")
        .filter(Boolean)
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toLocaleUpperCase("tr-TR"),
      color: "#E5EADD",
      districtIds,
      categoryIds,
      image:
        districts.find((d) => d.id === districtIds[0])?.image ||
        images.istanbul,
      readMinutes: Math.max(
        1,
        Math.ceil(body.trim().split(/\s+/).length / 180),
      ),
      language,
    };
    setState((prev) => ({
      ...prev,
      userArticles: [
        article,
        ...prev.userArticles.filter((a) => a.id !== existing?.id),
      ],
    }));
    setSheet(null);
    navigate("community");
    setToast(t.published);
  }
  function deleteStory(article: Article) {
    if (
      article.author !== state.demoName ||
      !state.userArticles.some((a) => a.id === article.id)
    )
      return;
    setState((prev) => ({
      ...prev,
      userArticles: prev.userArticles.filter((a) => a.id !== article.id),
      saved: {
        ...prev.saved,
        blogs: prev.saved.blogs.filter((id) => id !== article.id),
      },
    }));
    setSheet(null);
    setToast(t.deletedStory);
  }
  async function openMap(place: Place) {
    const web = `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`;
    const native =
      Platform.OS === "ios"
        ? `maps://?q=${encodeURIComponent(place.name)}&ll=${place.latitude},${
            place.longitude
          }`
        : `geo:${place.latitude},${place.longitude}?q=${place.latitude},${
            place.longitude
          }(${encodeURIComponent(place.name)})`;
    try {
      if (Platform.OS === "web") await Linking.openURL(web);
      else {
        try {
          await Linking.openURL(native);
        } catch {
          await Linking.openURL(web);
        }
      }
    } catch {
      setToast(t.mapError);
    }
  }
  return {
    state,
    setState,
    ready,
    colors,
    language,
    t,
    articles,
    tab,
    detail,
    setDetail,
    sheet,
    setSheet,
    collection,
    setCollection,
    toast,
    setToast,
    navigate,
    closeSheet,
    openAuth,
    toggleSave,
    createStory,
    completeDemo,
    logout,
    publishStory,
    deleteStory,
    openMap,
  };
}

const Context = createContext<ReturnType<typeof useGezginStore> | null>(null);
export function GezginProvider({ children }: { children: React.ReactNode }) {
  const store = useGezginStore();
  return <Context.Provider value={store}>{children}</Context.Provider>;
}
export function useGezgin() {
  const store = useContext(Context);
  if (!store) throw new Error("GezginProvider is required");
  return store;
}
