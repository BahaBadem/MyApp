import { rest } from "./supabase";
import type { Article, Category, District, Language, Localized, Place } from "../data/catalog";
import type { Catalog, HomeContent, PostRow, Profile } from "./dataTypes";
import { postToArticle } from "./dataTypes";
import type { SaveKind } from "../state/model";
import { visitEstimates } from "../data/visitEstimates";
import { resolvePlacePhoto } from "../data/placePhotos";

export const emptySaved = () => ({ blogs: [] as string[], activities: [] as string[], places: [] as string[] });
type PlaceRow = { id: string; district_id: string; name: string; description: Localized; note: Localized; latitude: number; longitude: number; image: string; checked_at: string; coordinate_accuracy: "approximate" };
export async function loadCatalog(): Promise<Catalog> {
  const [categories, districts, rawPlaces, links, sources, placeSources, notes, home] = await Promise.all([
    rest<Category[]>("categories", { query: { order: "sort_order" } }),
    rest<District[]>("districts", { query: { order: "sort_order" } }),
    rest<PlaceRow[]>("places"),
    rest<{ place_id: string; category_id: string; activity: Localized }[]>("place_categories"),
    rest<{ id: string; title: string; url: string }[]>("content_sources"),
    rest<{ place_id: string; source_id: string }[]>("place_sources"),
    rest<{ district_id: string; category_id: string; note: Localized }[]>("district_category_notes"),
    rest<HomeContent>("home_content", { single: true }),
  ]);
  return { categories, districts,
    places: rawPlaces.map((p): Place => {
      const matches = links.filter((l) => l.place_id === p.id);
      return resolvePlacePhoto({ id: p.id, districtId: p.district_id, name: p.name, description: p.description,
        estimatedVisitMinutes: visitEstimates[p.id] ?? null,
        note: p.note, latitude: p.latitude, longitude: p.longitude, image: p.image,
        checkedAt: p.checked_at, coordinateAccuracy: p.coordinate_accuracy,
        categoryIds: matches.map((l) => l.category_id),
        activities: Object.fromEntries(matches.map((l) => [l.category_id, l.activity])),
        sourceIds: placeSources.filter((l) => l.place_id === p.id).map((l) => l.source_id) });
    }),
    contentSources: Object.fromEntries(sources.map((s) => [s.id, { title: s.title, url: s.url }])),
    districtCategoryNotes: notes.reduce<Catalog["districtCategoryNotes"]>((out, n) => {
      (out[n.district_id] ??= {})[n.category_id] = n.note; return out;
    }, {}), home };
}
export async function loadProfile(id: string): Promise<Profile> {
  const [profile, role] = await Promise.all([
    rest<{ id: string; display_name: string }>("profiles", { query: { id: `eq.${id}` }, single: true }),
    rest<{ role: string }>("user_roles", { query: { user_id: `eq.${id}` }, single: true }),
  ]);
  return { id, displayName: profile.display_name, role: role.role === "admin" ? "admin" : "user" };
}
export async function loadPosts(): Promise<Article[]> {
  return (await rest<PostRow[]>("posts", { query: { order: "created_at.desc" } })).map(postToArticle);
}
const targetColumn = { places: "place_id", activities: "category_id", blogs: "post_id" } as const;
export async function loadFavorites(userId: string) {
  const data = await rest<{ place_id: string | null; category_id: string | null; post_id: string | null }[]>("favorites", { query: { user_id: `eq.${userId}` } });
  const saved = emptySaved();
  for (const row of data) {
    if (row.place_id) saved.places.push(row.place_id);
    if (row.category_id) saved.activities.push(row.category_id);
    if (row.post_id) saved.blogs.push(row.post_id);
  }
  return saved;
}
export async function setFavorite(userId: string, kind: SaveKind, id: string, add: boolean) {
  const column = targetColumn[kind];
  if (add) {
    try { await rest("favorites", { method: "POST", body: { user_id: userId, [column]: id } }); }
    catch (error) { if (!(error instanceof Error) || error.message !== "23505") throw error; }
  } else await rest("favorites", { method: "DELETE", query: { user_id: `eq.${userId}`, [column]: `eq.${id}` } });
}
export async function submitPost(profile: Profile, title: string, body: string, districtIds: string[], categoryIds: string[], language: Language, image: string, id?: string) {
  const values = { title: { tr: title.trim(), en: title.trim() }, body: { tr: body.trim(), en: body.trim() },
    district_ids: districtIds, category_ids: categoryIds, original_language: language, image, status: "pending" };
  await rest("posts", id ? { method: "PATCH", query: { id: `eq.${id}`, author_id: `eq.${profile.id}` }, body: values, single: true }
    : { method: "POST", body: { ...values, author_id: profile.id, author_name: profile.displayName }, single: true });
}
export async function moderatePost(id: string, from: "pending" | "published", to: "published" | "rejected" | "removed") {
  await rest("posts", { method: "PATCH", query: { id: `eq.${id}`, status: `eq.${from}` }, body: { status: to }, single: true });
}
export async function removePost(id: string) {
  await rest("posts", { method: "DELETE", query: { id: `eq.${id}` }, single: true });
}
export async function updateContent(table: "districts" | "places" | "home_content", id: string | boolean, values: Record<string, unknown>) {
  await rest(table, { method: "PATCH", query: { id: `eq.${id}` }, body: values, single: true });
}
