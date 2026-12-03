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
  categories,
  districts,
  contentSources,
  type Article,
  type Place,
} from "../data/catalog";
import { photoSources } from "../data/photoSources";
import { useGezgin } from "../state/GezginContext";
import { toggleId, validStory } from "../state/model";
import { Icon } from "./Icon";
import { Author } from "./content";
import { Button, Chip, Heading, Label, Photo, RoundButton } from "./ui";
import { titleCase } from "../utils/text";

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
              <DemoForm />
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
                <PlaceResearch place={sheet.value} />
                <View style={{ flexDirection: "row", gap: 10 }}>
                  <View style={{ flex: 1 }}>
                    <Button
                      title={t.map}
                      icon="external"
                      onPress={() => openMap(sheet.value)}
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
                {!!state.demoName &&
                  sheet.value.author === state.demoName &&
                  state.userArticles.some((a) => a.id === sheet.value.id) && (
                    <View style={{ gap: 10, marginTop: 10 }}>
                      <Button
                        title={
                          lang === "tr" ? "Hikâyeyi düzenle" : "Edit story"
                        }
                        icon="edit"
                        secondary
                        onPress={() =>
                          setSheet({ type: "write", article: sheet.value })
                        }
                      />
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
                              ? "Bu hikâye cihazından silinecek."
                              : "This story will be deleted from this device."}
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

function PlaceResearch({ place }: { place: Place }) {
  const { colors: c, language: lang, t, setToast } = useGezgin();
  const date = new Date(`${place.checkedAt}T12:00:00Z`).toLocaleDateString(
    lang === "tr" ? "tr-TR" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" },
  );
  return (
    <View style={{ gap: 18, marginBottom: 24 }}>
      <View style={{ gap: 13 }}>
        <Label color={c.sage}>{t.placeActivities}</Label>
        {place.categoryIds.map((id) => {
          const category = categories.find((item) => item.id === id)!;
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
          {t.areaCoverPhoto}
        </Text>
      </View>
      <View style={{ gap: 8 }}>
        <Label color={c.sage}>{t.contentSources}</Label>
        <Text style={{ color: c.muted, fontSize: 11, lineHeight: 19 }}>
          {t.researchChecked}: {date}
        </Text>
        {place.sourceIds.map((id) => {
          const source = contentSources[id];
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
            ? "Semt kapakları Wikimedia Commons üzerinden yüklenir. Fotoğraflar ekrana göre kırpılır; mekân kartları ilgili semtin kapağını kullanır."
            : "District covers are loaded from Wikimedia Commons and cropped to fit. Place cards reuse the district cover."
        }
      />
      <View style={{ gap: 23 }}>
        {Object.values(photoSources).map((photo) => (
          <View key={photo.district} style={{ gap: 9 }}>
            <Text style={{ color: c.text, fontSize: 16, fontWeight: "600" }}>
              {photo.district}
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

function DemoForm() {
  const { colors: c, t, completeDemo } = useGezgin();
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const submit = () =>
    name.trim().length >= 2 ? completeDemo(name) : setError(true);
  return (
    <View>
      <View
        style={{
          width: 66,
          height: 66,
          backgroundColor: c.primarySoft,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 24,
          marginBottom: 21,
        }}
      >
        <Icon name="compass" color={c.primary} size={36} />
      </View>
      <Heading title={t.demoTitle} subtitle={t.demoBody} />
      <Label style={{ marginBottom: 10 }}>{t.name}</Label>
      <TextInput
        accessibilityLabel={t.name}
        value={name}
        onChangeText={setName}
        maxLength={40}
        autoComplete="off"
        placeholder={t.namePlaceholder}
        placeholderTextColor={c.muted}
        style={[
          styles.input,
          {
            color: c.text,
            backgroundColor: c.surface,
            borderColor: c.border,
            marginBottom: 17,
          },
        ]}
        onSubmitEditing={submit}
      />
      {error && (
        <Text
          accessibilityLiveRegion="polite"
          style={{
            color: c.primary,
            fontSize: 12,
            lineHeight: 20,
            marginBottom: 15,
          }}
        >
          {t.demoNameError}
        </Text>
      )}
      <Button title={t.demoButton} icon="arrow" onPress={submit} />
    </View>
  );
}

function StoryForm({ article }: { article?: Article }) {
  const { colors: c, language: lang, t, publishStory } = useGezgin();
  const [title, setTitle] = useState(article?.title[lang] || "");
  const [body, setBody] = useState(article?.body[lang] || "");
  const [selectedDistricts, setDistricts] = useState<string[]>(
    article?.districtIds || [],
  );
  const [selectedCategories, setCategories] = useState<string[]>(
    article?.categoryIds || [],
  );
  const [error, setError] = useState(false);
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
        title={t.publish}
        icon="edit"
        onPress={() => {
          if (!validStory(title, body, selectedDistricts, selectedCategories)) {
            setError(true);
            return;
          }
          publishStory(
            title,
            body,
            selectedDistricts,
            selectedCategories,
            article?.id,
          );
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
