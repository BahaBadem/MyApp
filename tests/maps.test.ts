import assert from "node:assert/strict";
import { test } from "node:test";
import { Script } from "node:vm";
import { researchedPlaces } from "../src/data/researchedContent.ts";
import { distanceKm, externalMapUrls, hasCoordinates, launchExternalMap, mapRegion } from "../src/utils/maps.ts";
import { mapDocument } from "../src/utils/mapDocument.ts";

test("missing and invalid coordinates cannot create a marker or external map link", () => {
  for (const point of [{}, { latitude: null, longitude: null }, { latitude: NaN, longitude: 29 },
    { latitude: 41, longitude: Infinity }, { latitude: "41", longitude: "29" },
    { latitude: 91, longitude: 29 }, { latitude: 41, longitude: -181 }]) {
    assert.equal(hasCoordinates(point), false);
    assert.equal(externalMapUrls({ name: "Test", ...point } as any, "ios"), null);
  }
  assert.equal(hasCoordinates({ latitude: 0, longitude: 0 }), true);
});

test("all catalogue locations fit inside the initial map viewport", () => {
  const region = mapRegion(researchedPlaces);
  for (const place of researchedPlaces) {
    assert.ok(hasCoordinates(place), place.id);
    assert.ok(Math.abs(place.latitude - region.latitude) < region.latitudeDelta / 2, place.id);
    assert.ok(Math.abs(place.longitude - region.longitude) < region.longitudeDelta / 2, place.id);
  }
  const single = mapRegion([researchedPlaces[0]]);
  assert.equal(single.latitude, researchedPlaces[0].latitude);
  assert.ok(single.latitudeDelta > 0);
  assert.ok(Number.isFinite(mapRegion([]).longitude));
});

test("platform map and directions URLs use the same destination and safely encode names", () => {
  const place = { latitude: 41.025, longitude: 29.01, name: "İskele & Park? #1" };
  for (const platform of ["ios", "android", "web"]) {
    const map = externalMapUrls(place, platform)!;
    const route = externalMapUrls(place, platform, true)!;
    assert.equal(new URL(map.web).searchParams.get("query"), "41.025,29.01");
    assert.equal(new URL(route.web).searchParams.get("destination"), "41.025,29.01");
    assert.ok(route.native.includes("41.025,29.01"));
    assert.ok(!map.native.includes("& Park?"));
  }
});

test("native directions open once and fall back to the same web destination when unavailable", async () => {
  const place = { latitude: 41.025, longitude: 29.01, name: "İskele & Park" };
  for (const platform of ["ios", "android"]) {
    const urls = externalMapUrls(place, platform, true)!;
    const opened: string[] = [];
    assert.equal(await launchExternalMap(place, platform, async (url) => { opened.push(url); }, true), "opened");
    assert.deepEqual(opened, [urls.native]);
    opened.length = 0;
    assert.equal(await launchExternalMap(place, platform, async (url) => {
      opened.push(url); if (url === urls.native) throw new Error("No maps app");
    }, true), "opened");
    assert.deepEqual(opened, [urls.native, urls.web]);
  }
});

test("map launch failures reach the caller, web uses HTTPS, and missing locations launch nothing", async () => {
  const place = { latitude: 41.025, longitude: 29.01, name: "Test" };
  const attempts: string[] = [];
  assert.equal(await launchExternalMap(place, "android", async (url) => { attempts.push(url); throw new Error("Offline"); }, true), "failed");
  assert.equal(attempts.length, 2);
  attempts.length = 0;
  assert.equal(await launchExternalMap(place, "web", async (url) => { attempts.push(url); }, true), "opened");
  assert.equal(attempts.length, 1);
  assert.equal(new URL(attempts[0]).protocol, "https:");
  attempts.length = 0;
  assert.equal(await launchExternalMap({ ...place, latitude: NaN }, "ios", async (url) => { attempts.push(url); }, true), "missing");
  assert.deepEqual(attempts, []);
});

test("straight-line distances handle zero, a known latitude difference, and the antimeridian", () => {
  const point = { latitude: 0, longitude: 0 };
  assert.equal(distanceKm(point, point), 0);
  assert.ok(Math.abs(distanceKm(point, { latitude: 1, longitude: 0 })! - 111.195) < 0.001);
  assert.ok(distanceKm({ latitude: 0, longitude: 179.9 }, { latitude: 0, longitude: -179.9 })! < 23);
  assert.equal(distanceKm(point, { latitude: NaN, longitude: 0 }), null);
});

test("web map treats catalogue strings as data, preserves attribution, and validates parent messages", () => {
  const malicious = '</script><script>globalThis.compromised=true</script>';
  const html = mapDocument([{ id: malicious, name: malicious, latitude: 41, longitude: 29 }], malicious, false);
  assert.ok(!html.includes(malicious));
  assert.ok(html.includes("OpenStreetMap"));
  assert.ok(html.includes("https://www.openstreetmap.org/copyright"));
  assert.ok(html.includes("event.source!==parent"));
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter(Boolean);
  assert.equal(scripts.length, 1);
  assert.doesNotThrow(() => new Script(scripts[0]));
});
