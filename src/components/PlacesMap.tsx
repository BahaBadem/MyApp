import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useGezgin } from "../state/GezginContext";
import { hasCoordinates, mapRegion } from "../utils/maps";
import { Button } from "./ui";
import type { PlacesMapProps } from "./PlacesMap.types";

// Metro selects PlacesMap.web.tsx for the browser; this file is native only.
export default function PlacesMap({ places, selectedId, onSelect, userLocation, height = 390 }: PlacesMapProps) {
  const { colors: c, language, state } = useGezgin();
  const map = useRef<MapView>(null);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const points = places.filter(hasCoordinates);
  const coordinates = userLocation && hasCoordinates(userLocation) ? [...points, userLocation] : points;
  const signature = coordinates.map((p) => `${p.latitude}:${p.longitude}`).join("|");
  useEffect(() => {
    if (!ready) return;
    if (coordinates.length === 1) map.current?.animateToRegion(mapRegion(coordinates), 250);
    else if (coordinates.length > 1) map.current?.fitToCoordinates(coordinates, {
      edgePadding: { top: 45, bottom: 45, left: 40, right: 40 }, animated: true,
    });
  }, [signature, ready]);
  useEffect(() => {
    if (ready) return;
    const timer = setTimeout(() => setSlow(true), 12000);
    return () => clearTimeout(timer);
  }, [ready, attempt]);
  return <View style={{ height, overflow: "hidden", borderRadius: 20, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface }}>
    <MapView key={attempt} ref={map} style={{ flex: 1 }} initialRegion={mapRegion(coordinates)}
      onMapReady={() => { setReady(true); setSlow(false); }} userInterfaceStyle={state.dark ? "dark" : "light"}
      showsUserLocation={false} showsMyLocationButton={false} toolbarEnabled={false}>
      {points.map((place) => <Marker key={place.id} identifier={place.id}
        coordinate={{ latitude: place.latitude, longitude: place.longitude }} title={place.name}
        pinColor={selectedId === place.id ? c.sage : c.primary}
        onPress={() => onSelect(place)} />)}
      {userLocation && hasCoordinates(userLocation) && <Marker coordinate={userLocation} pinColor="#3578C8" title={language === "tr" ? "Konumun" : "Your Location"} />}
    </MapView>
    {!ready && <View style={{ position: "absolute", top: 12, left: 12, right: 12, padding: 12, borderRadius: 12, backgroundColor: c.surface, gap: 10 }}>
      {!slow && <ActivityIndicator color={c.primary} />}
      <Text style={{ color: c.muted, fontSize: 12, lineHeight: 20 }}>{language === "tr"
        ? slow ? "Harita yüklenemedi. Bağlantını kontrol edebilir veya aşağıdaki yer listesini kullanabilirsin." : "Harita yükleniyor…"
        : slow ? "The map could not load. Check your connection or use the place list below." : "Loading map…"}</Text>
      {slow && <Button title={language === "tr" ? "Tekrar Dene" : "Retry"} secondary onPress={() => { setReady(false); setSlow(false); setAttempt((n) => n + 1); }} />}
    </View>}
  </View>;
}
