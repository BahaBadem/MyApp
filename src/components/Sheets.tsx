import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  type Article,
  type Place,
} from "../data/catalog";
import { allPhotoCredits } from "../data/placePhotos";
import { visitUpdates } from "../data/visitUpdates";
import { useGezgin } from "../state/GezginContext";
import { toggleId, validStory } from "../state/model";
import { Icon } from "./Icon";
import { Author } from "./content";
import { Button, Chip, Heading, Label, Photo, RoundButton } from "./ui";
import AuthForm from "./AuthForm";
import ContentEditor from "./ContentEditor";
import { titleCase } from "../utils/text";
import { hasCoordinates } from "../utils/maps";
import PlacesMap from "./PlacesMap";
import { formatVisitMinutes } from "../data/visitEstimates";

export default function Sheets() {
  const {
    sheet,
    closeSheet,
    colors: c,
    language: lang,
    t,
    state,
    toggleSave,
    openMap,
    setSheet,
    deleteStory,
    categories, districts, profile, isAdmin, moderate,
  } = useGezgin();
  const insets = useSafeAreaInsets();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const articleId = sheet?.type === "article" ? sheet.value.id : null;
  useEffect(() => {
    setConfirmDelete(false);
  }, [articleId]);
  return (
    <Modal
      visible={!!sheet}
      transparent
      animationType="slide"
      onRequestClose={closeSheet}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{
          flex: 1,
          backgroundColor: "rgba(30,29,25,0.42)",
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <View style={StyleSheet.absoluteFill} onTouchEnd={closeSheet} />
        <View
          accessibilityViewIsModal
          style={{
            backgroundColor: c.bg,
            borderTopLeftRadius: 29,
            borderTopRightRadius: 29,
            width: "100%",
            maxWidth: 650,
            maxHeight: "92%",
            paddingBottom: Math.max(insets.bottom, 18),
          }}
        >
          <View style={{ alignItems: "center", paddingTop: 10 }}>
            <View
              style={{
                width: 38,
                height: 4,
                borderRadius: 2,
                backgroundColor: c.border,
              }}
            />
          </View>
          <View
            style={{ alignItems: "flex-end", paddingRight: 18, paddingTop: 7 }}
          >
            <RoundButton
              icon="close"
              size={38}
              label={t.close}
              onPress={closeSheet}
            />
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: 24, paddingTop: 7 }}
          >
            {sheet?.type === "auth" ? (
              <AuthForm />
            ) : sheet?.type === "editContent" ? (
              <ContentEditor key={`${sheet.target}:${sheet.id}`} target={sheet.target} id={sheet.id} />
            ) : sheet?.type === "write" ? (
              <StoryForm
                key={sheet.article?.id || "new"}
                article={sheet.article}
              />
            ) : sheet?.type === "credits" ? (
              <PhotoCredits />
            ) : sheet?.type === "info" ? (
              <>
                <Heading title={sheet.title} />
                <Text style={{ color: c.muted, fontSize: 15, lineHeight: 27 }}>
                  {sheet.body}
                </Text>
              </>
            ) : sheet?.type === "place" ? (
              <>
                <Photo
                  uri={sheet.value.image}
                  style={{ height: 215, borderRadius: 21, marginBottom: 22 }}
                />
                <Label color={c.sage}>
                  {districts
                    .find((d) => d.id === sheet.value.districtId)
                    ?.name.toLocaleUpperCase(lang === "tr" ? "tr-TR" : "en-GB")}
                </Label>
                <View style={{ marginTop: 12 }}>
                  <Heading
                    title={sheet.value.name}
                    subtitle={sheet.value.description[lang]}
                  />
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 8,
                    marginBottom: 24,
                  }}
                >
                  {sheet.value.categoryIds.map((id) => {
                    const cat = categories.find((a) => a.id === id);
                    return cat ? (
                      <Chip key={id} title={cat.label[lang]} icon={cat.icon} />
                    ) : null;
                  })}
                </View>
                {isAdmin && <View style={{ marginBottom: 15 }}><Button title={t.editContent} secondary icon="edit" onPress={() => setSheet({ type: "editContent", target: "place", id: sheet.value.id })} /></View>}
                <PlaceResearch place={sheet.value} />
                <Text style={{ color: c.muted, fontSize: 12, lineHeight: 21, marginBottom: 18 }}>{sheet.value.estimatedVisitMinutes != null
                  ? lang === "tr" ? `Tahmini Ziyaret Süresi: ${formatVisitMinutes(sheet.value.estimatedVisitMinutes, lang)}. Planlama tahminidir; ulaşım, sıra ve molaları kapsamaz. Seçtiğin aktiviteye göre değişebilir.`
                    : `Estimated Visit: ${formatVisitMinutes(sheet.value.estimatedVisitMinutes, lang)}. A planning estimate excluding travel, queues and breaks. It may vary with your chosen activity.`
                  : lang === "tr" ? "Bu yer için ziyaret süresi henüz eklenmedi." : "A visit duration has not been added for this place yet."}</Text>
                <PlaceLocation key={sheet.value.id} place={sheet.value} />
                <View style={{ flexDirection: "row", gap: 10 }}>
                  <View style={{ flex: 1 }}>
                    <Button
                      title={lang === "tr" ? "Yol Tarifi" : "Directions"}
                      icon="external"
                      disabled={!hasCoordinates(sheet.value)}
                      onPress={() => openMap(sheet.value, true)}
                    />
                  </View>
                  <RoundButton
                    size={50}
                    label={
                      state.saved.places.includes(sheet.value.id)
                        ? t.unsave
                        : t.save
                    }
                    icon={
                      state.saved.places.includes(sheet.value.id)
                        ? "check"
                        : "bookmark"
                    }
                    filled={state.saved.places.includes(sheet.value.id)}
                    onPress={() => toggleSave("places", sheet.value.id)}
                  />
                </View>
              </>
            ) : sheet?.type === "article" ? (
              <>
                <Photo
                  uri={sheet.value.image}
                  style={{ height: 220, borderRadius: 22, marginBottom: 22 }}
                />
                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 7,
                    marginBottom: 17,
                  }}
                >
                  {sheet.value.districtIds.map((id) => (
                    <Chip
                      key={id}
                      title={districts.find((d) => d.id === id)?.name || id}
                    />
                  ))}
                </View>
                <Heading title={sheet.value.title[lang]} />
                <Author article={sheet.value} />
                {!!sheet.value.status && <Text style={{ color: c.primary, marginTop: 12 }}>{sheet.value.status === "published" ? t.publishedStatus : t[sheet.value.status]}</Text>}
                <Text
                  style={{
                    color: c.text,
                    fontSize: 15,
                    lineHeight: 29,
                    marginTop: 23,
                    marginBottom: 25,
                  }}
                >
                  {sheet.value.body[lang]}
                </Text>
                {(!sheet.value.status || sheet.value.status === "published") && (
                <Button
                  title={
                    state.saved.blogs.includes(sheet.value.id)
                      ? t.unsave
                      : t.save
                  }
                  icon="bookmark"
                  secondary
                  onPress={() => toggleSave("blogs", sheet.value.id)}
                />
                )}
                {isAdmin && sheet.value.status === "pending" && <View style={{ gap: 10, marginTop: 12 }}>
                  <Button title={t.approve} onPress={() => void moderate(sheet.value, "published")} />
                  <Button title={t.reject} secondary onPress={() => void moderate(sheet.value, "rejected")} />
                </View>}
                {isAdmin && sheet.value.status === "published" && <View style={{ marginTop: 12 }}><Button title={t.takeDown} secondary onPress={() => void moderate(sheet.value, "removed")} /></View>}
                {!!profile && sheet.value.authorId === profile.id && (
                    <View style={{ gap: 10, marginTop: 10 }}>
                      {sheet.value.status !== "removed" && <Button
                        title={
                          lang === "tr" ? "Hikâyeyi düzenle" : "Edit story"
                        }
                        icon="edit"
                        secondary
                        onPress={() =>
                          setSheet({ type: "write", article: sheet.value })
                        }
                      />}
                      {confirmDelete ? (
                        <View
                          style={{
                            gap: 10,
                            padding: 14,
                            borderRadius: 14,
                            backgroundColor: c.primarySoft,
                          }}
                        >
                          <Text
                            style={{
                              color: c.text,
                              fontSize: 13,
                              lineHeight: 22,
                            }}
                          >
                            {lang === "tr"
                              ? "Bu yazı hesabından ve topluluk listesinden silinecek."
                              : "This story will be deleted from your account and the community."}
                          </Text>
                          <Button
                            title={t.deleteStory}
                            icon="delete"
                            onPress={() => {
                              deleteStory(sheet.value);
                              setConfirmDelete(false);
                            }}
                          />
                          <Button
                            title={lang === "tr" ? "Vazgeç" : "Cancel"}
                            secondary
                            onPress={() => setConfirmDelete(false)}
                          />
                        </View>
                      ) : (
                        <Button
                          title={t.deleteStory}
                          secondary
                          icon="delete"
                          onPress={() => setConfirmDelete(true)}
                        />
                      )}
                    </View>
                  )}
              </>
            ) : null}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function PlaceLocation({ place }: { place: Place }) {
  const { colors: c, language: lang } = useGezgin();
  const [visible, setVisible] = useState(false);
  if (!hasCoordinates(place)) return <Text style={{ color: c.muted, lineHeight: 22, marginBottom: 16 }}>
    {lang === "tr" ? "Bu yerin konum bilgisi henüz eklenmedi." : "Location information has not been added for this place yet."}
  </Text>;
  return <View style={{ gap: 12, marginBottom: 18 }}>
    <Button secondary icon="pin" title={lang === "tr" ? visible ? "Haritayı Gizle" : "Uygulamada Haritayı Göster" : visible ? "Hide Map" : "Show Map Here"} onPress={() => setVisible((value) => !value)} />
    {visible && <>
      <PlacesMap places={[place]} selectedId={place.id} onSelect={() => {}} height={280} />
      <Text style={{ color: c.muted, fontSize: 11, lineHeight: 19 }}>{lang === "tr"
        ? "İşaret yaklaşık konumu gösterir; giriş noktası farklı olabilir. Yol tarifinden önce ziyaret notunu kontrol et."
        : "The marker shows an approximate location; the entrance may differ. Check the visitor note before getting directions."}</Text>
    </>}
  </View>;
}

function PlaceResearch({ place }: { place: Place }) {
  const { colors: c, language: lang, t, setToast, categories, contentSources } = useGezgin();
  const checked = new Date(`${place.checkedAt}T12:00:00Z`);
  const date = Number.isNaN(checked.valueOf()) ? (lang === "tr" ? "Tarih belirtilmedi" : "Date unavailable") : checked.toLocaleDateString(
    lang === "tr" ? "tr-TR" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" },
  );
  const update = visitUpdates[place.id];
  const openSource = (url: string) => Linking.openURL(url).catch(() => setToast(t.sourceError));
  return (
    <View style={{ gap: 18, marginBottom: 24 }}>
      <View style={{ gap: 13 }}>
        <Label color={c.sage}>{t.placeActivities}</Label>
        {place.categoryIds.map((id) => {
          const category = categories.find((item) => item.id === id);
          if (!category || !place.activities[id]) return null;
          return (
            <View key={id} style={{ gap: 4 }}>
              <Text style={{ color: c.text, fontSize: 13, fontWeight: "600" }}>
                {titleCase(category.label[lang], lang)}
              </Text>
              <Text style={{ color: c.muted, fontSize: 13, lineHeight: 22 }}>
                {place.activities[id][lang]}
              </Text>
            </View>
          );
        })}
      </View>
      <View
        style={{
          backgroundColor: c.sand,
          padding: 15,
          borderRadius: 14,
          gap: 8,
        }}
      >
        <Label color={c.sage}>{t.visitNote}</Label>
        <Text style={{ color: c.muted, fontSize: 12, lineHeight: 21 }}>
          {place.note[lang]}
        </Text>
        {place.categoryIds.includes("cycling") && (
          <Text style={{ color: c.muted, fontSize: 12, lineHeight: 21 }}>
            {t.cyclingNote}
          </Text>
        )}
        <Text style={{ color: c.muted, fontSize: 11, lineHeight: 20 }}>
          {t.approximateLocation}
        </Text>
        <Text style={{ color: c.muted, fontSize: 11, lineHeight: 20 }}>
          {place.photoKind === "place" ? (lang === "tr" ? "Görsel bu mekâna aittir; ekrana göre kırpılır." : "The photo depicts this place and is cropped to fit.")
            : place.photoKind === "custom" ? (lang === "tr" ? "Yönetici tarafından eklenen görsel; kaynak bilgisi belirtilmedi." : "An administrator-provided image; source information has not been supplied.") : t.areaCoverPhoto}
        </Text>
        {place.photoCredit && <View style={{ gap: 8 }}>
          <Text style={{ color: c.muted, fontSize: 11, lineHeight: 19 }}>{place.photoCredit.label}</Text>
          <Text style={{ color: c.muted, fontSize: 11, lineHeight: 19 }}>{place.photoCredit.author} · {place.photoCredit.license}</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
            <Pressable accessibilityRole="link" onPress={() => void openSource(place.photoCredit!.source)} style={{ minHeight: 40, justifyContent: "center" }}><Text style={{ color: c.primary, fontSize: 11, textDecorationLine: "underline" }}>{lang === "tr" ? "Fotoğraf Kaynağı" : "Photo Source"}</Text></Pressable>
            <Pressable accessibilityRole="link" onPress={() => void openSource(place.photoCredit!.licenseUrl)} style={{ minHeight: 40, justifyContent: "center" }}><Text style={{ color: c.primary, fontSize: 11, textDecorationLine: "underline" }}>{lang === "tr" ? "Lisans" : "License"}</Text></Pressable>
          </View>
        </View>}
      </View>
      {update && <View style={{ padding: 15, borderRadius: 14, backgroundColor: c.sageSoft, gap: 10 }}>
        <Label color={c.sage}>{lang === "tr" ? "Ziyaret Öncesi Güncel Not" : "Visitor Update"}</Label>
        <Text style={{ color: c.text, fontSize: 12, lineHeight: 21 }}>{update.address}</Text>
        <Text style={{ color: c.muted, fontSize: 12, lineHeight: 21 }}>{update.note[lang]}</Text>
        <Text style={{ color: c.muted, fontSize: 11 }}>{lang === "tr" ? "Kaynak Kontrolü" : "Source Checked"}: {new Date(`${update.checkedAt}T12:00:00Z`).toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB")}</Text>
        <Pressable accessibilityRole="link" onPress={() => void openSource(update.source.url)} style={{ minHeight: 40, justifyContent: "center" }}><Text style={{ color: c.primary, fontSize: 12, textDecorationLine: "underline" }}>{update.source.title}</Text></Pressable>
      </View>}
      <View style={{ gap: 8 }}>
        <Label color={c.sage}>{t.contentSources}</Label>
        <Text style={{ color: c.muted, fontSize: 11, lineHeight: 19 }}>
          {t.researchChecked}: {date}
        </Text>
        {place.sourceIds.map((id) => {
          const source = contentSources[id];
          if (!source) return null;
          return (
            <Pressable
              key={id}
              accessibilityRole="link"
              accessibilityLabel={`${source.title} · ${t.openSource}`}
              onPress={() =>
                Linking.openURL(source.url).catch(() => setToast(t.sourceError))
              }
              style={{
                flexDirection: "row",
                gap: 10,
                alignItems: "center",
                paddingVertical: 10,
              }}
            >
              <Icon name="external" size={17} color={c.primary} />
              <Text
                style={{
                  flex: 1,
                  color: c.primary,
                  fontSize: 12,
                  lineHeight: 20,
                  textDecorationLine: "underline",
                }}
              >
                {source.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function PhotoCredits() {
  const { colors: c, language: lang, setToast } = useGezgin();
  const open = (url: string) =>
    Linking.openURL(url).catch(() =>
      setToast(
        lang === "tr" ? "Bağlantı açılamadı." : "Could not open the link.",
      ),
    );
  return (
    <>
      <Heading
        title={
          lang === "tr"
            ? "Görsellerin arkasındaki isimler"
            : "The people behind the photos"
        }
        subtitle={
          lang === "tr"
            ? "Bölge kapakları ve kaynaklı mekân fotoğrafları Wikimedia Commons üzerinden yüklenir. Fotoğraflar ekrana göre kırpılır. Her fotoğrafın yazarı, kaynağı ve lisansı aşağıdadır."
            : "District covers and sourced place photos load from Wikimedia Commons and are cropped to fit. Authors, sources and licences are listed below."
        }
      />
      <View style={{ gap: 23 }}>
        {allPhotoCredits.map((photo) => (
          <View key={photo.image} style={{ gap: 9 }}>
            <Text style={{ color: c.text, fontSize: 16, fontWeight: "600" }}>
              {photo.label}
            </Text>
            <Text style={{ color: c.muted, fontSize: 12 }}>
              {photo.author} · {photo.license}
            </Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Button
                title={lang === "tr" ? "Kaynak" : "Source"}
                secondary
                onPress={() => {
                  open(photo.source);
                }}
              />
              <Button
                title={lang === "tr" ? "Lisans" : "License"}
                secondary
                onPress={() => {
                  open(photo.licenseUrl);
                }}
              />
            </View>
          </View>
        ))}
      </View>
    </>
  );
}

function StoryForm({ article }: { article?: Article }) {
  const { colors: c, language: lang, t, publishStory, districts, categories } = useGezgin();
  const [title, setTitle] = useState(article?.title[lang] || "");
  const [body, setBody] = useState(article?.body[lang] || "");
  const [selectedDistricts, setDistricts] = useState<string[]>(
    article?.districtIds || [],
  );
  const [selectedCategories, setCategories] = useState<string[]>(
    article?.categoryIds || [],
  );
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <View>
      <Heading title={t.storyTitle} subtitle={t.storyHint} />
      <Label style={{ marginBottom: 9 }}>{t.title}</Label>
      <TextInput
        accessibilityLabel={t.title}
        value={title}
        onChangeText={setTitle}
        maxLength={100}
        placeholder={t.titlePlaceholder}
        placeholderTextColor={c.muted}
        style={[
          styles.input,
          {
            color: c.text,
            backgroundColor: c.surface,
            borderColor: c.border,
            marginBottom: 20,
          },
        ]}
      />
      <Label style={{ marginBottom: 9 }}>{t.story}</Label>
      <TextInput
        accessibilityLabel={t.story}
        value={body}
        onChangeText={setBody}
        maxLength={6000}
        multiline
        placeholder={t.storyPlaceholder}
        placeholderTextColor={c.muted}
        style={[
          styles.input,
          {
            height: 170,
            textAlignVertical: "top",
            color: c.text,
            backgroundColor: c.surface,
            borderColor: c.border,
            marginBottom: 20,
          },
        ]}
      />
      <Label style={{ marginBottom: 12 }}>{t.relatedDistrict}</Label>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 7,
          marginBottom: 20,
        }}
      >
        {districts.map((d) => (
          <Chip
            key={d.id}
            title={d.name}
            selected={selectedDistricts.includes(d.id)}
            onPress={() => setDistricts((prev) => toggleId(prev, d.id))}
          />
        ))}
      </View>
      <Label style={{ marginBottom: 12 }}>{t.relatedCategory}</Label>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 7,
          marginBottom: 20,
        }}
      >
        {categories.map((cat) => (
          <Chip
            key={cat.id}
            title={cat.label[lang]}
            icon={cat.icon}
            selected={selectedCategories.includes(cat.id)}
            onPress={() => setCategories((prev) => toggleId(prev, cat.id))}
          />
        ))}
      </View>
      {error && (
        <Text
          accessibilityLiveRegion="polite"
          style={{
            color: c.primary,
            fontSize: 12,
            lineHeight: 21,
            marginBottom: 15,
          }}
        >
          {t.storyError}
        </Text>
      )}
      <Button
        title={busy ? t.working : t.publish}
        disabled={busy}
        icon="edit"
        onPress={async () => {
          if (busy) return;
          if (!validStory(title, body, selectedDistricts, selectedCategories)) {
            setError(true);
            return;
          }
          setBusy(true);
          await publishStory(
            title,
            body,
            selectedDistricts,
            selectedCategories,
            article?.id,
          );
          setBusy(false);
        }}
      />
      <Text
        style={{
          color: c.muted,
          fontSize: 11,
          lineHeight: 20,
          textAlign: "center",
          marginTop: 12,
        }}
      >
        {t.publishHint}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  input: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 15,
    fontSize: 14,
    lineHeight: 23,
  },
});
