import type { Sheet } from "./GezginContext";
import type { Article } from "../data/catalog";
import type { Catalog } from "../services/dataTypes";

export function reconcileOpenContent(sheet: Sheet, fresh: {
  catalog?: Catalog; articles?: Article[]; canEditContent?: boolean;
}): Sheet {
  if (!sheet) return sheet;
  if (sheet.type === "place" && fresh.catalog) {
    const value = fresh.catalog.places.find((place) => place.id === sheet.value.id);
    return value ? { ...sheet, value } : null;
  }
  if (sheet.type === "article" && fresh.articles) {
    // The service has already applied the current account's row-access rules.
    const value = fresh.articles.find((article) => article.id === sheet.value.id);
    return value ? { ...sheet, value } : null;
  }
  if (sheet.type === "editContent") {
    if (fresh.canEditContent === false) return null;
    if (fresh.catalog && sheet.target !== "home") {
      const values = sheet.target === "place" ? fresh.catalog.places : fresh.catalog.districts;
      if (!values.some((value) => value.id === sheet.id)) return null;
    }
  }
  if (sheet.type === "write" && sheet.article && fresh.articles) {
    const article = fresh.articles.find((value) => value.id === sheet.article!.id);
    if (!article || article.status === "removed") return null;
  }
  // Keep unsent forms and authentication intact while unrelated data refreshes.
  return sheet;
}
