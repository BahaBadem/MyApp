import assert from "node:assert/strict";
import { test } from "node:test";
import { decodeState, toggleId, validStory } from "../src/state/model.ts";
import { weatherKind } from "../src/services/weather.ts";

test("saving and removing IDs leaves the original collection intact", () => {
  const original = ["moda"];
  const added = toggleId(original, "salacak");
  assert.deepEqual(added, ["moda", "salacak"]);
  assert.deepEqual(original, ["moda"]);
  assert.deepEqual(toggleId(added, "moda"), ["salacak"]);
});

test("a story needs real content and at least one district or activity", () => {
  assert.equal(validStory("     ", "x".repeat(40), ["uskudar"], []), false);
  assert.equal(validStory("Yeni keşif", "Çok kısa.", ["uskudar"], []), false);
  assert.equal(validStory("Yeni keşif", "x".repeat(40), [], []), false);
  assert.equal(validStory("Yeni keşif", "x".repeat(40), [], ["coast"]), true);
});

test("broken or unsupported saved data recovers to a usable state", () => {
  for (const raw of [null, "{broken", "null", '{"version":99}', "[]"]) {
    const value = decodeState(raw);
    assert.equal(value.language, "tr");
    assert.equal(value.demoName, null);
    assert.deepEqual(value.saved, { blogs: [], activities: [], places: [] });
  }
});

test("saved preferences and collections survive serialization", () => {
  const state = decodeState(null);
  state.language = "en";
  state.dark = true;
  state.demoName = "Demo Gezgin";
  state.saved.places = ["salacak"];
  state.saved.activities = ["cycling"];
  assert.deepEqual(decodeState(JSON.stringify(state)), state);
});

test("invalid collection entries are removed and IDs are deduplicated", () => {
  const state = decodeState(
    JSON.stringify({
      version: 1,
      language: "xx",
      dark: "true",
      demoName: " ",
      saved: { places: ["moda", null, "moda", 4], blogs: false },
      userArticles: [null, {}],
    }),
  );
  assert.equal(state.language, "tr");
  assert.equal(state.dark, false);
  assert.equal(state.demoName, null);
  assert.deepEqual(state.saved.places, ["moda"]);
  assert.deepEqual(state.saved.blogs, []);
  assert.deepEqual(state.userArticles, []);
});

test("WMO snow, fog and storm codes are not confused", () => {
  assert.equal(weatherKind(0), "clear");
  assert.equal(weatherKind(3), "cloudy");
  assert.equal(weatherKind(48), "foggy");
  assert.equal(weatherKind(75), "snowy");
  assert.equal(weatherKind(86), "snowy");
  assert.equal(weatherKind(95), "rainy");
});
