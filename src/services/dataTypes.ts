import type { Article, Category, District, Localized, Place } from "../data/catalog";
import type { ContentSource } from "../data/researchedContent";

export type Role = "user" | "admin";
export type Profile = { id: string; displayName: string; role: Role };
export type PostStatus = "pending" | "published" | "rejected" | "removed";
export type HomeContent = {
  greeting: Localized;
  title: Localized;
  subtitle: Localized;
  activity_title: Localized;
  activity_subtitle: Localized;
  activity_button: Localized;
  district_id: string;
  category_id: string;
};
export type Catalog = {
  categories: Category[];
  districts: District[];
  places: Place[];
  contentSources: Record<string, ContentSource>;
  districtCategoryNotes: Record<string, Record<string, Localized>>;
  home: HomeContent;
};
export type PostRow = {
  id: string;
  author_id: string | null;
  author_name: string;
  title: Localized;
  body: Localized;
  original_language: "tr" | "en";
  district_ids: string[];
  category_ids: string[];
  status: PostStatus;
  image: string;
};
export function postToArticle(row: PostRow): Article {
  return {
    id: row.id,
    authorId: row.author_id,
    status: row.status,
    author: row.author_name,
    title: row.title,
    body: row.body,
    excerpt: { tr: row.body.tr.slice(0, 110), en: row.body.en.slice(0, 110) },
    language: row.original_language,
    districtIds: row.district_ids,
    categoryIds: row.category_ids,
    image: row.image,
    initials: row.author_name.split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toLocaleUpperCase("tr-TR"),
    color: "#E5EADD",
    readMinutes: Math.max(1, Math.ceil(row.body[row.original_language].split(/\s+/).length / 180)),
  };
}
