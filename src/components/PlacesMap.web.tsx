import React, { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { useGezgin } from "../state/GezginContext";
import { hasCoordinates } from "../utils/maps";
import { mapDocument } from "../utils/mapDocument";
import { Button } from "./ui";
import type { PlacesMapProps } from "./PlacesMap.types";

export default function PlacesMap({ places, selectedId, onSelect, userLocation, height = 390 }: PlacesMapProps) {
  const { language, state, colors: c } = useGezgin();
  const frame = useRef<HTMLIFrameElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const signature = JSON.stringify(places.filter(hasCoordinates).map(({ id, name, latitude, longitude }) => ({ id, name, latitude, longitude })));
  const document = useMemo(() => mapDocument(JSON.parse(signature), null, state.dark, userLocation, language === "tr" ? "Konumun" : "Your Location"), [signature, state.dark, attempt, userLocation?.latitude, userLocation?.longitude, language]);
  const latest = useRef({ places, onSelect, selectedId });
  latest.current = { places, onSelect, selectedId };
  useEffect(() => {
    setStatus("loading");
    const timer = setTimeout(() => setStatus((prev) => prev === "ready" ? prev : "error"), 15000);
    return () => clearTimeout(timer);
  }, [document]);
  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === "gezgin-map-ready") {
        setStatus("ready");
        frame.current?.contentWindow?.postMessage({ type: "gezgin-map-selection", id: latest.current.selectedId }, "*");
      }
      if (event.data?.type === "gezgin-map-error") setStatus("error");
      if (event.data?.type === "gezgin-map-select") {
        const place = latest.current.places.find((p) => p.id === event.data.id && hasCoordinates(p));
        if (place) latest.current.onSelect(place);
      }
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: "gezgin-map-selection", id: selectedId }, "*");
  }, [selectedId]);
  return <View style={{ height, overflow: "hidden", borderRadius: 20, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface }}>
    <iframe ref={frame} title={language === "tr" ? "Yerlerin Haritası" : "Map of Places"} srcDoc={document}
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" referrerPolicy="strict-origin-when-cross-origin"
      style={{ width: "100%", height: "100%", border: 0 }} />
    {status !== "ready" && <View style={{ position: "absolute", top: 12, left: 12, right: 12, padding: 12, borderRadius: 12, backgroundColor: c.surface, gap: 10 }}>
      {status === "loading" && <ActivityIndicator color={c.primary} />}
      <Text style={{ color: c.muted, fontSize: 12, lineHeight: 20 }}>{language === "tr"
        ? status === "error" ? "Harita yüklenemedi. Bağlantını kontrol edebilir veya aşağıdaki yer listesini kullanabilirsin." : "Harita yükleniyor…"
        : status === "error" ? "The map could not load. Check your connection or use the place list below." : "Loading map…"}</Text>
      {status === "error" && <Button title={language === "tr" ? "Tekrar Dene" : "Retry"} secondary onPress={() => setAttempt((n) => n + 1)} />}
    </View>}
  </View>;
}
