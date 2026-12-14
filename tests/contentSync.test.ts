import assert from "node:assert/strict";
import { test } from "node:test";
import { reconcileOpenContent } from "../src/state/contentSync.ts";

test("an open place or article receives refreshed data and disappears when no longer accessible", () => {
  const place: any = { id: "moda", name: "Moda", image: "old" };
  const post: any = { id: "story", body: { tr: "old", en: "old" } };
  const catalog: any = { places: [{ ...place, image: "new" }], districts: [] };
  const placeSheet = reconcileOpenContent({ type: "place", value: place }, { catalog });
  assert.equal(placeSheet?.type === "place" && placeSheet.value.image, "new");
  assert.equal(reconcileOpenContent({ type: "place", value: place }, { catalog: { ...catalog, places: [] } }), null);
  const articleSheet = reconcileOpenContent({ type: "article", value: post }, { articles: [{ ...post, body: { tr: "new", en: "new" } }] });
  assert.equal(articleSheet?.type === "article" && articleSheet.value.body.tr, "new");
  assert.equal(reconcileOpenContent({ type: "article", value: post }, { articles: [] }), null);
});

test("revoked admin access and withdrawn editing targets close editors while unsent drafts remain intact", () => {
  assert.equal(reconcileOpenContent({ type: "editContent", target: "home" }, { canEditContent: false }), null);
  const editor = { type: "editContent", target: "place", id: "missing" } as const;
  assert.equal(reconcileOpenContent(editor, { catalog: { places: [], districts: [] } as any }), null);
  const draft = { type: "write" } as const;
  assert.equal(reconcileOpenContent(draft, { articles: [] }), draft);
  const auth = { type: "auth" } as const;
  assert.equal(reconcileOpenContent(auth, { articles: [], canEditContent: false }), auth);
  assert.equal(reconcileOpenContent({ type: "write", article: { id: "story" } as any }, { articles: [{ id: "story", status: "removed" } as any] }), null);
});

test("a partial refresh cannot erase an open detail whose source has not refreshed", () => {
  const detail = { type: "place", value: { id: "moda" } } as any;
  assert.equal(reconcileOpenContent(detail, { articles: [] }), detail);
  const article = { type: "article", value: { id: "story" } } as any;
  assert.equal(reconcileOpenContent(article, { catalog: { places: [], districts: [] } as any }), article);
});
