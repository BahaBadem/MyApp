import React, { useEffect, useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useGezgin } from "../state/GezginContext";
import { emptyPlaceFilters, filterPlaces, type PlaceFilters } from "../utils/placeFilters";
import { toggleId } from "../state/model";
import { formatVisitMinutes } from "../data/visitEstimates";
import { Button, Chip, Heading, Label, RoundButton } from "./ui";

export default function DiscoveryFilters({ visible, onClose, onApply }: {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: PlaceFilters) => void;
}) {
  const { colors: c, language, t, categories, districts, places, placeFilters } = useGezgin();
  const insets = useSafeAreaInsets();
  const [draft, setDraft] = useState(placeFilters);
  useEffect(() => { if (visible) setDraft({ ...placeFilters, categoryIds: [...placeFilters.categoryIds], districtIds: [...placeFilters.districtIds] }); }, [visible]);
  const tr = language === "tr";
  const count = filterPlaces(places, draft).length;
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
    <View style={{ flex: 1, backgroundColor: "rgba(30,29,25,0.42)", justifyContent: "flex-end", alignItems: "center", paddingTop: insets.top + 16 }}>
      <Pressable accessibilityRole="button" accessibilityLabel={t.close} onPress={onClose} style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0 }} />
      <View accessibilityViewIsModal style={{ width: "100%", maxWidth: 650, maxHeight: "100%", borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: c.bg, paddingBottom: Math.max(insets.bottom, 16) }}>
        <View style={{ paddingHorizontal: 22, paddingTop: 18, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Label>{tr ? "Yerleri Filtrele" : "Filter Places"}</Label>
          <RoundButton label={t.close} icon="close" size={40} onPress={onClose} />
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 22, gap: 22 }}>
          <View style={{ gap: 12 }}>
            <Heading title={tr ? "Ne Yapmak İstersin?" : "What Would You Like To Do?"} small />
            <Text style={{ color: c.muted, fontSize: 12, lineHeight: 20 }}>{tr ? "Birden fazla seçimde tüm aktivitelerin yapılabildiği yerler gösterilir." : "With multiple selections, places must support every selected activity."}</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {categories.map((category) => <Chip key={category.id} title={category.label[language]} icon={category.icon} selected={draft.categoryIds.includes(category.id)} onPress={() => setDraft((prev) => ({ ...prev, categoryIds: toggleId(prev.categoryIds, category.id) }))} />)}
            </View>
          </View>
          <View style={{ gap: 12 }}>
            <Heading title={tr ? "Hangi Bölgeler?" : "Which Areas?"} small />
            <Text style={{ color: c.muted, fontSize: 12 }}>{tr ? "Seçim yapmazsan tüm bölgeler gösterilir." : "Leave empty to include every area."}</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {districts.map((district) => <Chip key={district.id} title={district.name} selected={draft.districtIds.includes(district.id)} onPress={() => setDraft((prev) => ({ ...prev, districtIds: toggleId(prev.districtIds, district.id) }))} />)}
            </View>
          </View>
          <View style={{ gap: 12 }}>
            <Heading title={tr ? "Ne Kadar Vaktin Var?" : "How Much Time Do You Have?"} small />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              <Chip title={tr ? "Sınır Yok" : "Any Duration"} selected={draft.maxDurationMinutes == null} onPress={() => setDraft((prev) => ({ ...prev, maxDurationMinutes: null }))} />
              {[30, 60, 120, 240].map((minutes) => <Chip key={minutes} title={tr ? `En Fazla ${formatVisitMinutes(minutes, language)}` : `Up To ${formatVisitMinutes(minutes, language)}`} selected={draft.maxDurationMinutes === minutes} onPress={() => setDraft((prev) => ({ ...prev, maxDurationMinutes: minutes }))} />)}
            </View>
            <Text style={{ color: c.muted, fontSize: 12, lineHeight: 21 }}>{tr
              ? "Süreler planlama tahminidir; ulaşım, sıra ve molaları kapsamaz. Süre sınırı seçilirse süresi bilinmeyen yerler gösterilmez."
              : "Durations are planning estimates excluding travel, queues and breaks. Places with an unknown duration are excluded when a limit is selected."}</Text>
          </View>
          {!!draft.origin && <Text style={{ color: c.sage, fontSize: 12, lineHeight: 21 }}>{tr ? "Yakınımdaki Yerler de bu sonuçlara uygulanıyor." : "Nearby Places also applies to these results."}</Text>}
        </ScrollView>
        <View style={{ paddingHorizontal: 22, paddingTop: 14, borderTopWidth: 1, borderColor: c.border, flexDirection: "row", gap: 10 }}>
          <View style={{ flex: 1 }}><Button secondary title={tr ? "Temizle" : "Clear"} onPress={() => setDraft(emptyPlaceFilters())} /></View>
          <View style={{ flex: 2 }}><Button title={tr ? `${count} Yeri Göster` : `Show ${count} ${count === 1 ? "Place" : "Places"}`} onPress={() => onApply(draft)} /></View>
        </View>
      </View>
    </View>
  </Modal>;
}
