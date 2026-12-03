import React from "react";
import { Pressable, Text, View } from "react-native";
import { useGezgin } from "../state/GezginContext";
import { categories, places } from "../data/catalog";
import { BackRow, Button, Card, Empty, Heading, Label } from "../components/ui";
import { ArticleCard, PlaceRow } from "../components/content";
import { Icon } from "../components/Icon";
import { serif } from "../theme";
import { titleCase } from "../utils/text";

export default function SavedScreen() {
  const {
    colors: c,
    language: lang,
    t,
    state,
    articles,
    collection,
    setCollection,
    openAuth,
    setDetail,
  } = useGezgin();
  const titles = {
    blogs: t.savedBlogs,
    activities: t.savedActivities,
    places: t.savedPlaces,
  };
  const selectedBlogs = articles.filter((a) =>
    state.saved.blogs.includes(a.id),
  );
  const selectedActivities = categories.filter((a) =>
    state.saved.activities.includes(a.id),
  );
  const selectedPlaces = places.filter((a) =>
    state.saved.places.includes(a.id),
  );
  const counts = {
    blogs: selectedBlogs.length,
    activities: selectedActivities.length,
    places: selectedPlaces.length,
  };
  return (
    <>
      {!!collection && (
        <BackRow label={t.saved} onPress={() => setCollection(null)} />
      )}
      <Label color={c.sage} style={{ marginBottom: 13 }}>
        {lang === "tr" ? "SENİN KEŞİF DEFTERİN" : "YOUR DISCOVERY JOURNAL"}
      </Label>
      <Heading
        title={collection ? titles[collection] : t.savedTitle}
        subtitle={t.savedSubtitle}
      />
      {!state.demoName && (
        <Card style={{ padding: 22, marginBottom: 20, gap: 14 }}>
          <Text
            style={{
              fontFamily: serif,
              fontSize: 22,
              lineHeight: 30,
              color: c.text,
            }}
          >
            {titleCase(t.guestSaved, lang)}
          </Text>
          <Text style={{ color: c.muted, fontSize: 12, lineHeight: 22 }}>
            {t.guestSavedHint}
          </Text>
          <Button title={t.signIn} icon="person" onPress={openAuth} />
        </Card>
      )}
      {collection && state.demoName ? (
        <View style={{ gap: 12 }}>
          {collection === "blogs"
            ? selectedBlogs.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))
            : collection === "places"
              ? selectedPlaces.map((place) => (
                  <PlaceRow key={place.id} place={place} />
                ))
              : selectedActivities.map((cat) => (
                  <Pressable
                    accessibilityRole="button"
                    key={cat.id}
                    onPress={() => setDetail({ type: "category", id: cat.id })}
                  >
                    <Card
                      style={{
                        padding: 21,
                        flexDirection: "row",
                        gap: 16,
                        alignItems: "center",
                      }}
                    >
                      <View
                        style={{
                          padding: 13,
                          backgroundColor: cat.background,
                          borderRadius: 16,
                        }}
                      >
                        <Icon name={cat.icon} size={28} color={cat.color} />
                      </View>
                      <Text style={{ color: c.text, fontSize: 16, flex: 1 }}>
                        {titleCase(cat.label[lang], lang)}
                      </Text>
                      <Icon name="chevron" color={c.muted} />
                    </Card>
                  </Pressable>
                ))}
          {counts[collection] === 0 && (
            <Empty title={t.emptySaved} hint={t.emptySavedHint} />
          )}
        </View>
      ) : (
        <View style={{ gap: 16 }}>
          {(
            [
              {
                kind: "blogs",
                icon: "book",
                subtitle:
                  lang === "tr"
                    ? "İlham veren hikâyeler"
                    : "Stories that inspire",
                tint: "#F2E5DE",
                color: "#AA7058",
              },
              {
                kind: "activities",
                icon: "bicycle",
                subtitle:
                  lang === "tr"
                    ? "Sana iyi gelen uğraşlar"
                    : "Things that make you feel good",
                tint: "#E6ECDD",
                color: "#78895D",
              },
              {
                kind: "places",
                icon: "pin",
                subtitle:
                  lang === "tr"
                    ? "Bir gün giderim dediklerin"
                    : "Your next favourite places",
                tint: "#E2EBEC",
                color: "#6C8D93",
              },
            ] as const
          ).map((item) => (
            <Pressable
              accessibilityRole="button"
              key={item.kind}
              onPress={() =>
                state.demoName ? setCollection(item.kind) : openAuth()
              }
            >
              <Card
                style={{
                  padding: 22,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 17,
                }}
              >
                <View
                  style={{
                    width: 60,
                    height: 66,
                    borderRadius: 20,
                    backgroundColor: item.tint,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name={item.icon} size={31} color={item.color} />
                </View>
                <View style={{ flex: 1, gap: 7 }}>
                  <Text
                    style={{ color: c.text, fontSize: 18, fontFamily: serif }}
                  >
                    {titleCase(titles[item.kind], lang)}
                  </Text>
                  <Text style={{ color: c.muted, fontSize: 11 }}>
                    {item.subtitle}
                  </Text>
                  <Text style={{ color: c.primary, fontSize: 11 }}>
                    {state.demoName ? counts[item.kind] : 0} {t.item}
                  </Text>
                </View>
                <Icon name="chevron" color={c.muted} />
              </Card>
            </Pressable>
          ))}
        </View>
      )}
    </>
  );
}
