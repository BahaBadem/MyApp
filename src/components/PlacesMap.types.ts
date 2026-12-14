import type { Place } from "../data/catalog";
import type { Coordinates } from "../utils/maps";

export type PlacesMapProps = {
  places: Place[];
  selectedId?: string | null;
  onSelect: (place: Place) => void;
  height?: number;
  userLocation?: Coordinates | null;
};
