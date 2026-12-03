import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import {
  researchedPlaces,
  contentSources,
  districtCategoryNotes,
  researchDate,
} from "../src/data/researchedContent.ts";

// Read the actual UI catalogue IDs without loading React Native in Node.
const catalogue = readFileSync(
  new URL("../src/data/catalog.ts", import.meta.url),
  "utf8",
);
function idsBetween(start: string, end: string) {
  return [
    ...catalogue
      .split(start)[1]
      .split(end)[0]
      .matchAll(/id: "([a-z]+)"/g),
  ].map((m) => m[1]);
}
const categoryIds = idsBetween(
  "export const categories",
  "export const districts",
);
const districtIds = idsBetween("export const districts", "export const places");

test("every place has a unique ID, a real area, and bilingual activity instructions", () => {
  assert.equal(
    new Set(researchedPlaces.map((p) => p.id)).size,
    researchedPlaces.length,
  );
  for (const place of researchedPlaces) {
    assert.ok(districtIds.includes(place.districtId), place.id);
    assert.ok(place.categoryIds.length > 0, place.id);
    assert.deepEqual(
      [...place.categoryIds].sort(),
      Object.keys(place.activities).sort(),
      place.id,
    );
    for (const id of place.categoryIds)
      assert.ok(categoryIds.includes(id), `${place.id}: ${id}`);
    for (const value of [
      place.description,
      place.note,
      ...Object.values(place.activities),
    ]) {
      assert.ok(value.tr.trim().length > 15, `${place.id}: TR`);
      assert.ok(value.en.trim().length > 15, `${place.id}: EN`);
    }
    assert.equal(place.checkedAt, researchDate);
    assert.equal(place.coordinateAccuracy, "approximate");
    assert.ok(place.latitude > 40.7 && place.latitude < 41.4, place.id);
    assert.ok(place.longitude > 28.7 && place.longitude < 29.4, place.id);
  }
});

test("all recommendations have official source links, with no dangling references", () => {
  for (const place of researchedPlaces) {
    assert.ok(place.sourceIds.length > 0, place.id);
    for (const id of place.sourceIds) {
      const source = contentSources[id];
      assert.ok(source, `${place.id}: missing source ${id}`);
      assert.equal(new URL(source.url).protocol, "https:");
      assert.ok(source.title.trim());
    }
    if (place.categoryIds.includes("fishing")) {
      assert.ok(place.sourceIds.includes("fishingRules"), place.id);
      assert.ok(place.sourceIds.includes("fishingUpdate"), place.id);
    }
  }
});

test("all eight areas are populated and category gaps have bilingual explanations", () => {
  assert.equal(districtIds.length, 8);
  assert.equal(categoryIds.length, 9);
  for (const id of districtIds) {
    const local = researchedPlaces.filter((p) => p.districtId === id);
    assert.ok(local.length > 0, id);
    for (const category of categoryIds) {
      if (!local.some((p) => p.categoryIds.includes(category))) {
        const explanation = districtCategoryNotes[id]?.[category];
        assert.ok(
          explanation?.tr && explanation?.en,
          `${id}: unexplained ${category} gap`,
        );
      }
    }
  }
});

test("previously saved place IDs still resolve after the content migration", () => {
  const previousIds = [
    "moda",
    "yogurtcu",
    "caddebostan",
    "barismanco",
    "salacak",
    "fethipasa",
    "kuzguncuk",
    "beylerbeyi",
    "ortakoy",
    "yildiz",
    "deniz",
    "bebek",
    "suleymaniye",
    "balat",
    "gulhane",
    "arkeoloji",
    "galata",
    "modern",
    "karakoy",
    "pera",
    "emirgan",
    "belgrad",
    "rumeli",
    "tarabya",
    "mihrabat",
    "hidiv",
    "anadoluhisari",
    "cubuklu",
    "buyukada",
    "dilburnu",
    "heybeliada",
    "burgazada",
  ];
  const ids = new Set(researchedPlaces.map((p) => p.id));
  for (const id of previousIds) assert.ok(ids.has(id), id);
});
