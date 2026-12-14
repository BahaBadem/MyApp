import assert from "node:assert/strict";
import { test } from "node:test";
import { photoSources } from "../src/data/photoSources.ts";
import { placePhotoSources, resolvePlacePhoto, allPhotoCredits } from "../src/data/placePhotos.ts";
import { researchedPlaces } from "../src/data/researchedContent.ts";
import { visitUpdates } from "../src/data/visitUpdates.ts";

test("curated place photos have valid catalogue IDs and complete source/licence credits", () => {
  for (const [id, photo] of Object.entries(placePhotoSources)) {
    assert.ok(researchedPlaces.some((p) => p.id === id), id);
    assert.ok(photo.author.trim() && photo.label.trim(), id);
    assert.equal(new URL(photo.source).hostname, "commons.wikimedia.org");
    assert.equal(new URL(photo.licenseUrl).hostname, "creativecommons.org");
    assert.equal(new URL(photo.image).protocol, "https:");
    assert.match(photo.license, /^CC(?: BY(?:-SA)?|0) /);
    assert.ok(allPhotoCredits.some((credit) => credit.image === photo.image && credit.author === photo.author));
  }
  assert.equal(new Set(allPhotoCredits.map((credit) => credit.image)).size, allPhotoCredits.length);
});

test("default area covers upgrade to sourced place photos without overwriting administrator images", () => {
  const original = { id: "moda", districtId: "kadikoy", image: photoSources.kadikoy.image };
  const upgraded = resolvePlacePhoto(original);
  assert.equal(upgraded.image, placePhotoSources.moda.image);
  assert.equal(upgraded.photoKind, "place");
  const custom = resolvePlacePhoto({ ...original, image: "https://example.com/admin-photo.jpg" });
  assert.equal(custom.image, "https://example.com/admin-photo.jpg");
  assert.equal(custom.photoKind, "custom");
  assert.equal(custom.photoCredit, null);
  assert.equal(original.image, photoSources.kadikoy.image);
});

test("remaining area covers are labelled honestly and visitor updates keep their source date separate", () => {
  const area = resolvePlacePhoto({ id: "yenikapi", districtId: "fatih", image: photoSources.fatih.image });
  assert.equal(area.photoKind, "area");
  assert.equal(area.photoCredit?.author, photoSources.fatih.author);
  for (const [id, update] of Object.entries(visitUpdates)) {
    assert.ok(researchedPlaces.some((p) => p.id === id));
    assert.ok(update.address.trim());
    assert.ok(update.note.tr.trim() && update.note.en.trim());
    assert.match(update.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new URL(update.source.url).protocol, "https:");
  }
});

test("nearby neighbourhood and forest views retain their actual scope and photographer", () => {
  for (const id of ["balat", "karakoy", "belgrad"]) {
    const place = researchedPlaces.find((value) => value.id === id)!;
    const resolved = resolvePlacePhoto({ ...place, image: "" });
    assert.equal(resolved.photoKind, "area", id);
    assert.equal(resolved.photoCredit?.image, placePhotoSources[id].image);
    assert.equal(resolved.photoCredit?.author, placePhotoSources[id].author);
  }
});
