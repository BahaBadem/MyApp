import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View } from "react-native";
import { useGezgin } from "../state/GezginContext";
import { emptyPlaceFilters, filterPlaces } from "../utils/placeFilters";
import { distanceKm, hasCoordinates } from "../utils/maps";
import { formatVisitMinutes } from "../data/visitEstimates";
import { locateOnce, NearbyLocationError } from "../services/location";
import { Icon } from "./Icon";
import { Button, Chip, Empty } from "./ui";
import { PlaceRow } from "./content";
import PlacesMap from "./PlacesMap";
import DiscoveryFilters from "./DiscoveryFilters";

export function DiscoveryModes() {
  const { language, discoveryView, setDiscoveryView } = useGezgin();
  return <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
    <Chip title={language === "tr" ? "Bölgeler" : "Areas"} icon="districts" selected={discoveryView === "areas"} onPress={() => setDiscoveryView("areas")} />
    <Chip title={language === "tr" ? "Liste" : "List"} icon="book" selected={discoveryView === "list"} onPress={() => setDiscoveryView("list")} />
    <Chip title={language === "tr" ? "Harita" : "Map"} icon="pin" selected={discoveryView === "map"} onPress={() => setDiscoveryView("map")} />
  </View>;
}

export default function PlaceDiscovery() {
  const { colors: c, language, t, places, districts, categories, placeFilters: filters, setPlaceFilters,
    discoveryView, setDiscoveryView, setSheet } = useGezgin();
  const [panel, setPanel] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const generation = useRef(0);
  useEffect(() => () => { generation.current++; }, []);
  const tr = language === "tr";
  const results = filterPlaces(places, filters);
  const mapped = results.filter(hasCoordinates);
  const count = filters.categoryIds.length + filters.districtIds.length + (filters.maxDurationMinutes != null ? 1 : 0);
  const hasFilters = !!(count || filters.query.trim() || filters.origin);
  async function nearby() {
    if (locating) return;
    const request = ++generation.current;
    setLocating(true); setLocationError("");
    try {
      const origin = await locateOnce();
      if (generation.current !== request) return;
      setPlaceFilters((prev) => ({ ...prev, origin, radiusKm: prev.radiusKm ?? 3 }));
    } catch (error) {
      if (generation.current !== request) return;
      // A failed refresh must not keep filtering with an old location.
      setPlaceFilters((prev) => ({ ...prev, origin: null, radiusKm: null }));
      setLocationError(error instanceof NearbyLocationError && error.reason === "denied" ? "denied"
        : error instanceof NearbyLocationError && error.reason === "timeout" ? "timeout" : "unavailable");
    } finally { if (generation.current === request) setLocating(false); }
  }
  function clear() {
    generation.current++; setLocating(false); setLocationError(""); setSelectedId(null);
    setPlaceFilters(emptyPlaceFilters());
  }
  return <View style={{ gap: 16 }}>
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, borderRadius: 17, paddingHorizontal: 14 }}>
      <Icon name="search" color={c.muted} size={22} />
      <TextInput accessibilityLabel={tr ? "Yer Adına Göre Ara" : "Search By Place Name"} placeholder={tr ? "Yer Adına Göre Ara" : "Search By Place Name"}
        placeholderTextColor={c.muted} value={filters.query} onChangeText={(query) => setPlaceFilters((prev) => ({ ...prev, query }))}
        style={{ flex: 1, color: c.text, fontSize: 14, paddingVertical: 16 }} />
      {!!filters.query && <Pressable accessibilityRole="button" accessibilityLabel={tr ? "Aramayı Temizle" : "Clear Search"} onPress={() => setPlaceFilters((prev) => ({ ...prev, query: "" }))} style={{ padding: 10 }}><Icon name="close" size={18} color={c.muted} /></Pressable>}
    </View>
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
      <Button title={`${tr ? "Filtrele" : "Filter"}${count ? ` (${count})` : ""}`} icon="filter" onPress={() => setPanel(true)} />
      <Button title={locating ? tr ? "Konum Alınıyor…" : "Finding You…" : filters.origin ? tr ? "Konumu Yenile" : "Refresh Location" : tr ? "Yakınımdaki Yerler" : "Nearby Places"}
        icon="pin" secondary disabled={locating} onPress={() => void nearby()} />
      {locating && <Button title={tr ? "Vazgeç" : "Cancel"} secondary onPress={() => { generation.current++; setLocating(false); }} />}
      {hasFilters && <Button title={tr ? "Tümünü Temizle" : "Clear All"} secondary onPress={clear} />}
    </View>
    {!filters.origin && <Text style={{ color: c.muted, fontSize: 12, lineHeight: 20 }}>{tr ? "Yakındaki yerler için düğmeye dokununca konum izni istenir. Konumun yalnız bu arama için kullanılır." : "Tap Nearby Places to request location access. Your location is used only for this search."}</Text>}
    {locating && <ActivityIndicator color={c.primary} />}
    {!!locationError && <Text accessibilityLiveRegion="polite" style={{ color: c.primary, fontSize: 12, lineHeight: 21 }}>{locationError === "denied"
      ? tr ? "Konum izni verilmedi. İstersen cihaz veya tarayıcı ayarlarından izin verebilirsin. Diğer filtreleri kullanmaya devam edebilirsin." : "Location permission was denied. You can enable it in device or browser settings. Other filters are still available."
      : locationError === "timeout" ? tr ? "Konum zamanında alınamadı. Açık bir alanda yeniden deneyebilirsin." : "Location timed out. Try again in an open area."
        : tr ? "Konum alınamadı. Konum servislerini ve tarayıcı iznini kontrol edip yeniden dene." : "Location is unavailable. Check location services and browser permission, then try again."}</Text>}
    {!!filters.origin && <View style={{ gap: 10, padding: 14, borderRadius: 16, backgroundColor: c.sageSoft }}>
      <Text style={{ color: c.text, fontSize: 13, fontWeight: "600" }}>{tr ? "Yakınlık Mesafesi" : "Nearby Radius"}</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {[1, 3, 5, 10].map((radiusKm) => <Chip key={radiusKm} title={`${radiusKm} km`} selected={filters.radiusKm === radiusKm} onPress={() => setPlaceFilters((prev) => ({ ...prev, radiusKm }))} />)}
        <Chip title={tr ? "Kapat" : "Turn Off"} onPress={() => { generation.current++; setLocating(false); setLocationError(""); setPlaceFilters((prev) => ({ ...prev, origin: null, radiusKm: null })); }} />
      </View>
      <Text style={{ color: c.muted, fontSize: 11, lineHeight: 19 }}>{tr ? "Kuş uçuşu mesafe · En yakından uzağa sıralanır. Konumun değiştiyse Konumu Yenile’ye dokun." : "Straight-line distance · Sorted nearest first. Refresh your location if you have moved."}</Text>
    </View>}
    {count > 0 && <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 7 }}>
      {filters.categoryIds.map((id) => <Chip key={id} title={`${categories.find((cat) => cat.id === id)?.label[language] || id} ×`} selected onPress={() => setPlaceFilters((prev) => ({ ...prev, categoryIds: prev.categoryIds.filter((value) => value !== id) }))} />)}
      {filters.districtIds.map((id) => <Chip key={id} title={`${districts.find((district) => district.id === id)?.name || id} ×`} selected onPress={() => setPlaceFilters((prev) => ({ ...prev, districtIds: prev.districtIds.filter((value) => value !== id) }))} />)}
      {filters.maxDurationMinutes != null && <Chip title={`${tr ? "En Fazla" : "Up To"} ${formatVisitMinutes(filters.maxDurationMinutes, language)} ×`} selected onPress={() => setPlaceFilters((prev) => ({ ...prev, maxDurationMinutes: null }))} />}
    </View>}
    <Text accessibilityLiveRegion="polite" style={{ color: c.muted, fontSize: 12 }}>{tr ? `${results.length} Yer Bulundu` : `${results.length} ${results.length === 1 ? "Place" : "Places"} Found`}</Text>
    {discoveryView === "map" && mapped.length > 0 && <>
      <PlacesMap places={mapped} selectedId={selectedId} userLocation={filters.origin} onSelect={(place) => { setSelectedId(place.id); setSheet({ type: "place", value: place }); }} />
      <Text style={{ color: c.muted, fontSize: 11, lineHeight: 19 }}>{tr ? "İşarete dokunarak yer detayını açabilirsin. İşaretler yaklaşık konumu gösterir." : "Tap a marker to open place details. Markers show approximate locations."}</Text>
    </>}
    {discoveryView === "map" && results.length > mapped.length && <Text style={{ color: c.muted, fontSize: 12, lineHeight: 20 }}>{tr ? `${results.length - mapped.length} yerin konumu eksik; yalnız aşağıdaki listede gösteriliyor.` : `${results.length - mapped.length} places lack coordinates and appear only in the list below.`}</Text>}
    {results.length ? <View style={{ gap: 11 }}>
      {results.map((place) => <PlaceRow key={place.id} place={place} distance={filters.origin && hasCoordinates(place) ? distanceKm(filters.origin, place) : null} />)}
    </View> : <Empty title={tr ? "Eşleşen Yer Bulunamadı" : "No Matching Places"} hint={tr ? "Bir aktiviteyi kaldırabilir, süreyi veya yakınlık mesafesini artırabilir ya da filtreleri temizleyebilirsin." : "Remove an activity, increase the duration or nearby radius, or clear your filters."} icon="search">
      <Button title={tr ? "Filtreleri Temizle" : "Clear Filters"} secondary onPress={clear} />
    </Empty>}
    <DiscoveryFilters visible={panel} onClose={() => setPanel(false)} onApply={(next) => { generation.current++; setLocating(false); setPlaceFilters({ ...next, categoryMatch: "all" }); setPanel(false); if (discoveryView === "areas") setDiscoveryView("list"); }} />
  </View>;
}
