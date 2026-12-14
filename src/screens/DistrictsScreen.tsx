import React, { useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { useGezgin } from "../state/GezginContext";
import { Icon } from "../components/Icon";
import {
  BackRow,
  Button,
  Card,
  Empty,
  Heading,
  Label,
  Photo,
  RoundButton,
} from "../components/ui";
import { PlaceRow } from "../components/content";
import { serif } from "../theme";
import { titleCase } from "../utils/text";
import PlaceDiscovery, { DiscoveryModes } from "../components/PlaceDiscovery";
import { emptyPlaceFilters } from "../utils/placeFilters";

export default function DistrictsScreen() {
  const { colors: c, language: lang, t, setDetail, districts, places, categories, discoveryView } = useGezgin();
  const { width } = useWindowDimensions();
  const [search, setSearch] = useState("");
  const values = districts.filter((d) =>
    d.name
      .toLocaleLowerCase("tr-TR")
      .includes(search.trim().toLocaleLowerCase("tr-TR")),
  );
  return (
    <>
      <Label color={c.sage} style={{ marginBottom: 13 }}>
        İstanbul · {districts.length} {lang === "tr" ? "Bölge" : "Areas"}
      </Label>
      <Heading title={t.districtTitle} subtitle={t.districtSubtitle} />
      <DiscoveryModes />
      {discoveryView === "areas" ? <>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          backgroundColor: c.surface,
          borderWidth: 1,
          borderColor: c.border,
          paddingHorizontal: 16,
          borderRadius: 17,
          marginBottom: 24,
        }}
      >
        <Icon name="search" color={c.muted} size={22} />
        <TextInput
          accessibilityLabel={t.searchDistrict}
          value={search}
          onChangeText={setSearch}
          placeholder={t.searchDistrict}
          placeholderTextColor={c.muted}
          style={{ color: c.text, paddingVertical: 16, flex: 1, fontSize: 14 }}
        />
        {search.length > 0 && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.close}
            onPress={() => setSearch("")}
            style={{ padding: 8 }}
          >
            <Icon name="close" size={19} color={c.muted} />
          </Pressable>
        )}
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 17 }}>
        {values.map((d) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${d.name} ${t.explore}`}
            key={d.id}
            onPress={() => setDetail({ type: "district", id: d.id })}
            style={{ width: width >= 760 ? "48.8%" : "100%" }}
          >
            <Card>
              <Photo uri={d.image} dim style={{ height: 170 }}>
                <View style={{ padding: 19 }}>
                  <Text
                    style={{
                      color: "#FFFFFF",
                      fontFamily: serif,
                      fontSize: 29,
                    }}
                  >
                    {d.name}
                  </Text>
                </View>
              </Photo>
              <View style={{ padding: 17, gap: 12 }}>
                <Text style={{ color: c.muted, fontSize: 12, lineHeight: 20 }}>
                  {d.subtitle[lang]}
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={{ color: c.sage, fontSize: 11 }}>
                    {places.filter((p) => p.districtId === d.id).length}{" "}
                    {t.point} · {categories.length}{" "}
                    {lang === "tr" ? "kategori" : "categories"}
                  </Text>
                  <Icon name="arrow" color={c.primary} size={20} />
                </View>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>
      {values.length === 0 && (
        <Empty title={t.noResults} hint={t.noResultsHint} icon="search" />
      )}
      </> : <PlaceDiscovery />}
    </>
  );
}

export function DistrictDetail({ id }: { id: string }) {
  const { colors: c, language: lang, t, setDetail } = useGezgin();
  const { width } = useWindowDimensions();
  const { districts, categories, places, districtCategoryNotes, isAdmin, setSheet, navigate, setPlaceFilters, setDiscoveryView } = useGezgin();
  const district = districts.find((d) => d.id === id);
  if (!district) return <><BackRow label={t.districts} onPress={() => setDetail(null)} /><Empty title={lang === "tr" ? "Bölge Artık Görünmüyor" : "Area Unavailable"} hint={lang === "tr" ? "İçerik güncellenmiş olabilir. Bölge listesine dönerek keşfe devam edebilirsin." : "The content may have changed. Return to the area list to keep exploring."} icon="districts" /></>;
  return (
    <>
      <BackRow label={t.districts} onPress={() => setDetail(null)} />
      <Photo
        uri={district.image}
        dim
        style={{
          height: width >= 760 ? 320 : 245,
          borderRadius: 25,
          marginBottom: 24,
        }}
      >
        <View style={{ padding: 25, gap: 10 }}>
          <Label color="#F3EFDF">İSTANBUL</Label>
          <Text style={{ color: "#FFFFFF", fontFamily: serif, fontSize: 40 }}>
            {district.name}
          </Text>
          <Text style={{ color: "#F5F0E7", fontSize: 13, lineHeight: 22 }}>
            {district.subtitle[lang]}
          </Text>
        </View>
      </Photo>
      <Text
        style={{
          color: c.muted,
          fontSize: 14,
          lineHeight: 26,
          marginBottom: 27,
        }}
      >
        {district.description[lang]}
      </Text>
      {isAdmin && <Button title={t.editContent} secondary icon="edit" onPress={() => setSheet({ type: "editContent", target: "district", id })} />}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginVertical: 18 }}>
        <Button title={lang === "tr" ? "Bu Bölgede Filtrele" : "Filter This Area"} icon="filter" secondary onPress={() => { setPlaceFilters({ ...emptyPlaceFilters(), districtIds: [id] }); setDiscoveryView("list"); navigate("districts"); }} />
        <Button title={lang === "tr" ? "Haritada Gör" : "Show On Map"} icon="pin" secondary onPress={() => { setPlaceFilters({ ...emptyPlaceFilters(), districtIds: [id] }); setDiscoveryView("map"); navigate("districts"); }} />
      </View>
      <Heading title={t.allCategories} small />
      <View style={{ gap: 24 }}>
        {categories.map((cat) => {
          const items = places.filter(
            (p) => p.districtId === id && p.categoryIds.includes(cat.id),
          );
          return (
            <View key={cat.id}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 11,
                }}
              >
                <View
                  style={{
                    backgroundColor: cat.background,
                    borderRadius: 12,
                    padding: 9,
                  }}
                >
                  <Icon name={cat.icon} color={cat.color} size={22} />
                </View>
                <Text
                  style={{
                    color: c.text,
                    fontSize: 16,
                    fontWeight: "600",
                    flex: 1,
                  }}
                >
                  {titleCase(cat.label[lang], lang)}
                </Text>
                <Text style={{ color: c.muted, fontSize: 11 }}>
                  {items.length} {t.point}
                </Text>
              </View>
              {items.length ? (
                <View style={{ gap: 9 }}>
                  {items.map((place) => (
                    <PlaceRow
                      key={place.id}
                      place={place}
                      categoryId={cat.id}
                    />
                  ))}
                </View>
              ) : (
                <View
                  style={{
                    padding: 15,
                    borderRadius: 15,
                    borderWidth: 1,
                    borderStyle: "dashed",
                    borderColor: c.border,
                  }}
                >
                  <Text
                    style={{ color: c.muted, fontSize: 12, lineHeight: 20 }}
                  >
                    {districtCategoryNotes[id]?.[cat.id]?.[lang] || t.noPlaces}
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>
    </>
  );
}

export function CategoryDetail({ id }: { id: string }) {
  const {
    colors: c,
    language: lang,
    t,
    state,
    toggleSave,
    setDetail,
  } = useGezgin();
  const { categories, places, navigate, setPlaceFilters, setDiscoveryView } = useGezgin();
  const category = categories.find((a) => a.id === id);
  if (!category) return <><BackRow label={t.activities} onPress={() => setDetail(null)} /><Empty title={lang === "tr" ? "Aktivite Artık Görünmüyor" : "Activity Unavailable"} hint={lang === "tr" ? "Başka bir aktivite seçerek keşfe devam edebilirsin." : "Choose another activity to keep exploring."} icon="compass" /></>;
  const saved = state.saved.activities.includes(id);
  return (
    <>
      <BackRow label={t.activities} onPress={() => setDetail(null)} />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 22,
        }}
      >
        <View
          style={{
            width: 78,
            height: 78,
            backgroundColor: category.background,
            borderRadius: 28,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Icon name={category.icon} color={category.color} size={42} />
        </View>
        <RoundButton
          label={saved ? t.unsave : t.save}
          icon={saved ? "check" : "bookmark"}
          filled={saved}
          onPress={() => toggleSave("activities", id)}
        />
      </View>
      <Heading title={category.label[lang]} subtitle={t.categorySubtitle} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
        <Button title={lang === "tr" ? "Sonuçları Filtrele" : "Filter Results"} icon="filter" secondary onPress={() => { setPlaceFilters({ ...emptyPlaceFilters(), categoryIds: [id] }); setDiscoveryView("list"); navigate("districts"); }} />
        <Button title={lang === "tr" ? "Haritada Gör" : "Show On Map"} icon="pin" secondary onPress={() => { setPlaceFilters({ ...emptyPlaceFilters(), categoryIds: [id] }); setDiscoveryView("map"); navigate("districts"); }} />
      </View>
      <View style={{ gap: 11 }}>
        {places
          .filter((p) => p.categoryIds.includes(id))
          .map((place) => (
            <PlaceRow key={place.id} place={place} categoryId={id} />
          ))}
      </View>
    </>
  );
}
