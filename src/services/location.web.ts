import { hasCoordinates, type Coordinates } from "../utils/maps";
import { NearbyLocationError } from "./locationErrors";
export { NearbyLocationError } from "./locationErrors";

// The browser handles permission and a fresh position in one explicit request.
export function locateOnce(): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation || !window.isSecureContext) { reject(new NearbyLocationError("unavailable")); return; }
    navigator.geolocation.getCurrentPosition((position) => {
      const point = { latitude: position.coords.latitude, longitude: position.coords.longitude };
      if (hasCoordinates(point)) resolve(point);
      else reject(new NearbyLocationError("unavailable"));
    }, (error) => reject(new NearbyLocationError(error.code === 1 ? "denied" : error.code === 3 ? "timeout" : "unavailable")),
    { maximumAge: 0, timeout: 20000, enableHighAccuracy: false });
  });
}
