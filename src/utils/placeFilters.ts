import { distanceKm, hasCoordinates, type Coordinates } from "./maps.ts";

export type PlaceFilters = {
  query: string;
  categoryIds: string[];
  districtIds: string[];
  categoryMatch: "any" | "all";
  maxDurationMinutes?: number | null;
  origin?: Coordinates | null;
  radiusKm?: number | null;
};
type SearchablePlace = {
  name: string;
  districtId: string;
  categoryIds: string[];
  estimatedVisitMinutes?: number | null;
  latitude?: number;
  longitude?: number;
};

export const emptyPlaceFilters = (): PlaceFilters => ({ query: "", categoryIds: [], districtIds: [], categoryMatch: "all", maxDurationMinutes: null, origin: null, radiusKm: null });

export function normalizeSearch(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i").trim();
}

// Matching is explicit so the interface can apply the user's chosen rule.
export function filterPlaces<T extends SearchablePlace>(places: T[], filters: PlaceFilters): T[] {
  const query = normalizeSearch(filters.query);
  const results = places.filter((place) => {
    if (query && !normalizeSearch(place.name).includes(query)) return false;
    if (filters.districtIds.length && !filters.districtIds.includes(place.districtId)) return false;
    if (filters.maxDurationMinutes != null && (!Number.isFinite(place.estimatedVisitMinutes)
      || !place.estimatedVisitMinutes || place.estimatedVisitMinutes > filters.maxDurationMinutes)) return false;
    if (filters.origin) {
      if (!hasCoordinates(place)) return false;
      const distance = distanceKm(filters.origin, place);
      if (distance === null || (filters.radiusKm != null && distance > filters.radiusKm)) return false;
    }
    if (!filters.categoryIds.length) return true;
    const includes = (id: string) => place.categoryIds.includes(id);
    return filters.categoryMatch === "all" ? filters.categoryIds.every(includes) : filters.categoryIds.some(includes);
  });
  if (filters.origin) {
    const origin = filters.origin;
    results.sort((a, b) => distanceKm(origin, a as Coordinates)! - distanceKm(origin, b as Coordinates)!);
  }
  return results;
}
