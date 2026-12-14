import * as Location from "expo-location";
import { hasCoordinates, type Coordinates } from "../utils/maps";
import { NearbyLocationError } from "./locationErrors";
export { NearbyLocationError } from "./locationErrors";

// A single foreground fix, requested by an explicit tap. No tracking or persistence.
export async function locateOnce(): Promise<Coordinates> {
  if (!await Location.hasServicesEnabledAsync()) throw new NearbyLocationError("unavailable");
  const permission = await Location.requestForegroundPermissionsAsync();
  if (!permission.granted) throw new NearbyLocationError("denied");
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const position = await Promise.race([
      Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
      new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new NearbyLocationError("timeout")), 20000); }),
    ]);
    const point = { latitude: position.coords.latitude, longitude: position.coords.longitude };
    if (!hasCoordinates(point)) throw new NearbyLocationError("unavailable");
    return point;
  } finally { if (timer) clearTimeout(timer); }
}
