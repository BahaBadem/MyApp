import React, { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { useGezgin } from "../state/GezginContext";
import { Button, Chip, Heading, Label } from "./ui";
import type { Localized } from "../data/catalog";

type Target = "home" | "district" | "place";
export default function ContentEditor({ target, id }: { target: Target; id?: string }) {
  const { colors: c, language, t, homeContent, districts, places, categories, isAdmin, saveContent } = useGezgin();
  const original = target === "home" ? homeContent : target === "district" ? districts.find((d) => d.id === id) : places.find((p) => p.id === id);
  const [values, setValues] = useState<Record<string, any>>(() => original ? { ...original } : {});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const tr = language === "tr";
  if (!isAdmin || !original) return null;
  const bilingualFields = target === "home"
    ? [["greeting", "Üst başlık / Greeting"], ["title", "Başlık / Title"], ["subtitle", "Açıklama / Subtitle"], ["activity_title", "Aktivite başlığı / Activity title"], ["activity_subtitle", "Aktivite açıklaması / Activity subtitle"], ["activity_button", "Aktivite düğmesi / Activity button"]]
    : target === "district" ? [["subtitle", "Kısa açıklama / Subtitle"], ["description", "Açıklama / Description"]]
      : [["description", "Açıklama / Description"], ["note", "Ziyaret notu / Visitor note"]];
  const update = (key: string, value: unknown) => setValues((prev) => ({ ...prev, [key]: value }));
  const inputStyle = { color: c.text, backgroundColor: c.surface, padding: 14, borderWidth: 1, borderColor: c.border, borderRadius: 12, minHeight: 50 };
  async function submit() {
    if (busy) return;
    if (bilingualFields.some(([key]) => !values[key]?.tr?.trim() || !values[key]?.en?.trim()) || (target !== "home" && (!values.name?.trim() || !/^https:\/\//.test(values.image)))) {
      setError(tr ? "İki dildeki alanları, adı ve https:// ile başlayan görsel adresini kontrol et." : "Check both translations, name and the https:// image URL."); return;
    }
    const payload: Record<string, unknown> = Object.fromEntries(bilingualFields.map(([key]) => [key, values[key] as Localized]));
    if (target === "home") Object.assign(payload, { district_id: values.district_id, category_id: values.category_id });
    else Object.assign(payload, { name: values.name.trim(), image: values.image.trim() });
    if (target === "place") {
      const lat = Number(values.latitude), lng = Number(values.longitude);
      if (!String(values.latitude).trim() || !String(values.longitude).trim() || !Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) { setError(tr ? "Geçerli koordinat gir." : "Enter valid coordinates."); return; }
      Object.assign(payload, { latitude: lat, longitude: lng });
    }
    setBusy(true); setError("");
    const success = await saveContent(target, id, payload);
    if (!success) setError(t.serviceError);
    setBusy(false);
  }
  return <View style={{ gap: 13 }}>
    <Heading title={t.editContent} />
    {target !== "home" && <><Label>{tr ? "Ad" : "Name"}</Label><TextInput accessibilityLabel={tr ? "Ad" : "Name"} value={values.name} maxLength={target === "district" ? 80 : 150} onChangeText={(v) => update("name", v)} style={inputStyle} />
      <Label>{tr ? "Kapak Görseli" : "Cover Image"}</Label><TextInput accessibilityLabel={tr ? "Kapak Görseli" : "Cover Image"} value={values.image} onChangeText={(v) => update("image", v)} autoCapitalize="none" style={inputStyle} /></>}
    {bilingualFields.map(([key, label]) => <View key={key} style={{ gap: 9 }}><Label>{label}</Label>{(["tr", "en"] as const).map((lang) => <TextInput key={lang} accessibilityLabel={`${label} (${lang})`} value={values[key]?.[lang] || ""} onChangeText={(v) => update(key, { ...values[key], [lang]: v })} multiline maxLength={3000} placeholder={lang.toUpperCase()} placeholderTextColor={c.muted} style={inputStyle} />)}</View>)}
    {target === "home" && <><Label>{tr ? "Öne Çıkan Bölge" : "Featured Area"}</Label><View style={{ flexDirection: "row", flexWrap: "wrap", gap: 7 }}>{districts.map((d) => <Chip key={d.id} title={d.name} selected={values.district_id === d.id} onPress={() => update("district_id", d.id)} />)}</View>
      <Label>{tr ? "Öne Çıkan Aktivite" : "Featured Activity"}</Label><View style={{ flexDirection: "row", flexWrap: "wrap", gap: 7 }}>{categories.map((cat) => <Chip key={cat.id} title={cat.label[language]} selected={values.category_id === cat.id} onPress={() => update("category_id", cat.id)} />)}</View></>}
    {target === "place" && ["latitude", "longitude"].map((key) => <View key={key} style={{ gap: 8 }}><Label>{key === "latitude" ? (tr ? "Enlem" : "Latitude") : (tr ? "Boylam" : "Longitude")}</Label><TextInput accessibilityLabel={key} keyboardType="numbers-and-punctuation" value={String(values[key])} onChangeText={(v) => update(key, v)} style={inputStyle} /></View>)}
    {!!error && <Text accessibilityLiveRegion="polite" style={{ color: c.primary, lineHeight: 22 }}>{error}</Text>}
    <Button title={busy ? t.working : t.saveChanges} disabled={busy} onPress={() => void submit()} />
  </View>;
}
