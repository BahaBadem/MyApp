import type { Article, Language } from "../data/catalog";

export type SaveKind = "blogs" | "activities" | "places";
export type PrototypeState = {
  version: 1;
  language: Language;
  dark: boolean;
  demoName: string | null;
  saved: Record<SaveKind, string[]>;
  userArticles: Article[];
};
export const defaultState: PrototypeState = {
  version: 1,
  language: "tr",
  dark: false,
  demoName: null,
  saved: { blogs: [], activities: [], places: [] },
  userArticles: [],
};
export function toggleId(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id];
}
export function validStory(
  title: string,
  body: string,
  districtIds: string[],
  categoryIds: string[],
) {
  return (
    title.trim().length >= 5 &&
    body.trim().length >= 30 &&
    districtIds.length + categoryIds.length > 0
  );
}
export function decodeState(raw: string | null): PrototypeState {
  if (!raw)
    return {
      ...defaultState,
      saved: { blogs: [], activities: [], places: [] },
    };
  try {
    const value = JSON.parse(raw);
    if (!value || value.version !== 1) return decodeState(null);
    const strings = (input: unknown): string[] =>
      Array.isArray(input)
        ? [
            ...new Set(
              input.filter((item): item is string => typeof item === "string"),
            ),
          ]
        : [];
    return {
      version: 1,
      language: value.language === "en" ? "en" : "tr",
      dark: value.dark === true,
      demoName:
        typeof value.demoName === "string" && value.demoName.trim().length >= 2
          ? value.demoName.trim().slice(0, 40)
          : null,
      saved: {
        blogs: strings(value.saved?.blogs),
        activities: strings(value.saved?.activities),
        places: strings(value.saved?.places),
      },
      userArticles: Array.isArray(value.userArticles)
        ? value.userArticles.filter(
            (a: Article) =>
              a &&
              typeof a.id === "string" &&
              typeof a.author === "string" &&
              typeof a.initials === "string" &&
              typeof a.title?.tr === "string" &&
              typeof a.title?.en === "string" &&
              typeof a.body?.tr === "string" &&
              typeof a.body?.en === "string" &&
              typeof a.excerpt?.tr === "string" &&
              typeof a.excerpt?.en === "string" &&
              Array.isArray(a.districtIds) &&
              a.districtIds.every((id: unknown) => typeof id === "string") &&
              Array.isArray(a.categoryIds) &&
              a.categoryIds.every((id: unknown) => typeof id === "string") &&
              typeof a.color === "string" &&
              typeof a.image === "string" &&
              Number.isFinite(a.readMinutes),
          )
        : [],
    };
  } catch {
    return decodeState(null);
  }
}
