import assert from "node:assert/strict";
import { test } from "node:test";
import { researchedPlaces } from "../src/data/researchedContent.ts";
import { filterPlaces, normalizeSearch, type PlaceFilters } from "../src/utils/placeFilters.ts";
import { visitEstimates } from "../src/data/visitEstimates.ts";

const empty: PlaceFilters = { query: "", categoryIds: [], districtIds: [], categoryMatch: "any" };
const places = [
  { id: "one", name: "Üsküdar Sahili", districtId: "uskudar", categoryIds: ["coast", "photography"] },
  { id: "two", name: "Moda İskelesi", districtId: "kadikoy", categoryIds: ["coast"] },
  { id: "three", name: "Yıldız Parkı", districtId: "besiktas", categoryIds: ["photography", "picnic"] },
];

test("empty filters retain the complete catalogue, including after clearing selections", () => {
  assert.equal(filterPlaces(researchedPlaces, empty).length, 64);
  assert.deepEqual(filterPlaces(places, empty), places);
});

test("multiple activities support both any and all without duplicate results", () => {
  const base = { ...empty, categoryIds: ["coast", "photography"] };
  assert.deepEqual(filterPlaces(places, base).map((p) => p.id), ["one", "two", "three"]);
  assert.deepEqual(filterPlaces(places, { ...base, categoryMatch: "all" }).map((p) => p.id), ["one"]);
});

test("regions combine with activities and search, and impossible combinations return empty", () => {
  const regions = { ...empty, districtIds: ["uskudar", "kadikoy"], categoryIds: ["photography"] };
  assert.deepEqual(filterPlaces(places, regions).map((p) => p.id), ["one"]);
  assert.deepEqual(filterPlaces(places, { ...regions, query: "moda" }), []);
  assert.deepEqual(filterPlaces(places, { ...empty, query: "moda", districtIds: ["kadikoy"] }).map((p) => p.id), ["two"]);
});

test("Turkish place searches accept accents, dotted and dotless I, case and outer spaces", () => {
  for (const term of [" ÜSKÜDAR ", "uskudar", "üsküdar"]) {
    assert.deepEqual(filterPlaces(places, { ...empty, query: term }).map((p) => p.id), ["one"]);
  }
  assert.equal(normalizeSearch("YILDIZ PARKI"), normalizeSearch("Yıldız Parkı"));
  assert.deepEqual(filterPlaces(places, { ...empty, query: "iskele" }).map((p) => p.id), ["two"]);
});

test("duration limits are inclusive, unknown durations stay visible only without a limit", () => {
  const visits = places.map((place, i) => ({ ...place, estimatedVisitMinutes: [30, 60, null][i] }));
  assert.equal(filterPlaces(visits, empty).length, 3);
  assert.deepEqual(filterPlaces(visits, { ...empty, maxDurationMinutes: 30 }).map((p) => p.id), ["one"]);
  assert.deepEqual(filterPlaces(visits, { ...empty, maxDurationMinutes: 60 }).map((p) => p.id), ["one", "two"]);
});

test("every seeded place has an explicit planning estimate and stale IDs are rejected", () => {
  assert.deepEqual(Object.keys(visitEstimates).sort(), researchedPlaces.map((p) => p.id).sort());
  for (const value of Object.values(visitEstimates)) assert.ok([30, 60, 120, 240].includes(value));
  const catalog = researchedPlaces.map((p) => ({ ...p, estimatedVisitMinutes: visitEstimates[p.id] }));
  const selected = filterPlaces(catalog, { ...empty, categoryMatch: "all", categoryIds: ["views", "photography"], districtIds: ["uskudar"], maxDurationMinutes: 60 });
  assert.deepEqual(selected.map((p) => p.id), ["salacak", "buyukcamlica"]);
});

test("nearby sorts nearest first, combines all filters, and never mutates the catalogue", () => {
  const catalog = [
    { ...places[0], id: "far", latitude: 41.1, longitude: 29, estimatedVisitMinutes: 30 },
    { ...places[0], id: "middle", latitude: 41.01, longitude: 29, estimatedVisitMinutes: 30 },
    { ...places[0], id: "near", latitude: 41, longitude: 29, estimatedVisitMinutes: 60 },
    { ...places[0], id: "missing", latitude: NaN, longitude: 29, estimatedVisitMinutes: 30 },
  ];
  const filters = { ...empty, categoryMatch: "all" as const, origin: { latitude: 41, longitude: 29 }, radiusKm: 3 };
  assert.deepEqual(filterPlaces(catalog, filters).map((p) => p.id), ["near", "middle"]);
  assert.deepEqual(filterPlaces(catalog, { ...filters, categoryIds: ["coast", "photography"], districtIds: ["uskudar"], maxDurationMinutes: 30 }).map((p) => p.id), ["middle"]);
  assert.deepEqual(filterPlaces(catalog, { ...filters, radiusKm: 1 }).map((p) => p.id), ["near"]);
  assert.deepEqual(filterPlaces(catalog, empty).map((p) => p.id), ["far", "middle", "near", "missing"]);
});
