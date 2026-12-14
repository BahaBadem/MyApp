export type Coordinates = { latitude: number; longitude: number };

export function hasCoordinates(value: { latitude?: unknown; longitude?: unknown }): value is Coordinates {
  return typeof value.latitude === "number" && Number.isFinite(value.latitude)
    && Math.abs(value.latitude) <= 90
    && typeof value.longitude === "number" && Number.isFinite(value.longitude)
    && Math.abs(value.longitude) <= 180;
}

export function mapRegion(points: Coordinates[]) {
  const valid = points.filter(hasCoordinates);
  if (!valid.length) return { latitude: 41.035, longitude: 29.035, latitudeDelta: 0.4, longitudeDelta: 0.45 };
  const latitudes = valid.map((p) => p.latitude);
  const longitudes = valid.map((p) => p.longitude);
  const south = Math.min(...latitudes), north = Math.max(...latitudes);
  const west = Math.min(...longitudes), east = Math.max(...longitudes);
  return { latitude: (south + north) / 2, longitude: (west + east) / 2,
    latitudeDelta: Math.max(0.012, (north - south) * 1.3),
    longitudeDelta: Math.max(0.012, (east - west) * 1.3) };
}

export function distanceKm(from: Coordinates, to: Coordinates) {
  if (!hasCoordinates(from) || !hasCoordinates(to)) return null;
  const radians = (degrees: number) => degrees * Math.PI / 180;
  const dLat = radians(to.latitude - from.latitude);
  const dLon = radians(to.longitude - from.longitude);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(from.latitude)) * Math.cos(radians(to.latitude)) * Math.sin(dLon / 2) ** 2;
  return 6371.0088 * 2 * Math.atan2(Math.sqrt(Math.min(1, a)), Math.sqrt(Math.max(0, 1 - a)));
}

export function externalMapUrls(place: Coordinates & { name: string }, platform: string, directions = false) {
  if (!hasCoordinates(place)) return null;
  const coordinate = `${place.latitude},${place.longitude}`;
  const name = encodeURIComponent(place.name);
  const web = directions
    ? `https://www.google.com/maps/dir/?api=1&destination=${coordinate}`
    : `https://www.google.com/maps/search/?api=1&query=${coordinate}`;
  const native = platform === "ios"
    ? directions ? `https://maps.apple.com/?daddr=${coordinate}` : `https://maps.apple.com/?q=${name}&ll=${coordinate}`
    : directions ? `google.navigation:q=${coordinate}` : `geo:${coordinate}?q=${coordinate}(${name})`;
  return { web, native };
}

export async function launchExternalMap(
  place: Coordinates & { name: string }, platform: string,
  openURL: (url: string) => Promise<unknown>, directions = false,
): Promise<"opened" | "missing" | "failed"> {
  const urls = externalMapUrls(place, platform, directions);
  if (!urls) return "missing";
  if (platform !== "web") {
    try { await openURL(urls.native); return "opened"; } catch { /* Try the web destination below. */ }
  }
  try { await openURL(urls.web); return "opened"; } catch { return "failed"; }
}
