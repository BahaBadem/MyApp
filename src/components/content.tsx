import React from "react";
import { Pressable, Text, View } from "react-native";
import { Card, Photo } from "./ui";
import { Icon } from "./Icon";
import {
  type Article,
  type Place,
} from "../data/catalog";
import { useGezgin } from "../state/GezginContext";
import { serif } from "../theme";
import { titleCase } from "../utils/text";
import { formatVisitMinutes } from "../data/visitEstimates";

export function Author({ article }: { article: Article }) {
  const { colors: c, t } = useGezgin();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 16,
          backgroundColor: article.color,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 10, color: "#665646", fontWeight: "600" }}>
          {article.initials}
        </Text>
      </View>
      <Text style={{ color: c.text, fontSize: 11, flex: 1 }}>
        {article.author}
      </Text>
      <Icon name="clock" size={13} color={c.muted} />
      <Text style={{ color: c.muted, fontSize: 10 }}>
        {article.readMinutes} {t.minutes}
      </Text>
    </View>
  );
}
export function ArticleCard({
  article,
  compact = false,
}: {
  article: Article;
  compact?: boolean;
}) {
  const {
    categories,
    districts,
    colors: c,
    language: lang,
    t,
    state,
    setSheet,
    toggleSave,
  } = useGezgin();
  const saved = state.saved.blogs.includes(article.id);
  return (
    <Card>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={titleCase(article.title[lang], lang)}
        onPress={() => setSheet({ type: "article", value: article })}
      >
        <Photo uri={article.image} style={{ height: compact ? 155 : 190 }}>
          <View
            style={{
              position: "absolute",
              top: 13,
              left: 14,
              backgroundColor: "#FFFDF7",
              borderRadius: 22,
              paddingHorizontal: 11,
              paddingVertical: 6,
            }}
          >
            <Text style={{ fontSize: 10, color: "#715D4D" }}>
              {districts.find((d) => d.id === article.districtIds[0])?.name ||
                "İstanbul"}
            </Text>
          </View>
        </Photo>
        <View style={{ padding: 18, paddingBottom: 9 }}>
          <Text
            style={{
              color: c.text,
              fontFamily: serif,
              fontSize: 21,
              lineHeight: 28,
              letterSpacing: -0.4,
            }}
          >
            {titleCase(article.title[lang], lang)}
          </Text>
          <Text
            numberOfLines={2}
            style={{
              color: c.muted,
              fontSize: 12,
              lineHeight: 21,
              marginTop: 8,
            }}
          >
            {article.excerpt[lang]}
          </Text>
        </View>
      </Pressable>
      <View
        style={{
          paddingHorizontal: 18,
          paddingBottom: 14,
          paddingTop: 7,
          flexDirection: "row",
          gap: 7,
          alignItems: "center",
        }}
      >
        <View style={{ flex: 1 }}>
          <Author article={article} />
        </View>
        {(!article.status || article.status === "published") && <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${saved ? t.unsave : t.save}: ${
            article.title[lang]
          }`}
          onPress={() => toggleSave("blogs", article.id)}
          hitSlop={6}
          style={{ padding: 7 }}
        >
          <Icon
            name={saved ? "check" : "bookmark"}
            color={saved ? c.primary : c.muted}
            size={21}
          />
        </Pressable>}
      </View>
    </Card>
  );
}
export function PlaceRow({
  place,
  categoryId,
  distance,
}: {
  place: Place;
  categoryId?: string;
  distance?: number | null;
}) {
  const {
    categories,
    districts,
    colors: c,
    language: lang,
    t,
    state,
    setSheet,
    toggleSave,
  } = useGezgin();
  const saved = state.saved.places.includes(place.id);
  return (
    <Card
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        gap: 9,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={titleCase(place.name, lang)}
        onPress={() => setSheet({ type: "place", value: place })}
        style={{ flex: 1, flexDirection: "row", gap: 13, alignItems: "center" }}
      >
        <Photo
          uri={place.image}
          style={{ width: 67, height: 72, borderRadius: 13 }}
        />
        <View style={{ flex: 1, gap: 5 }}>
          <Text
            style={{
              color: c.text,
              fontSize: 13,
              fontWeight: "600",
              lineHeight: 19,
            }}
          >
            {titleCase(place.name, lang)}
          </Text>
          <Text style={{ color: c.muted, fontSize: 11 }}>
            {districts.find((d) => d.id === place.districtId)?.name}
          </Text>
          {(place.estimatedVisitMinutes != null || distance != null) && <Text style={{ color: c.muted, fontSize: 10, lineHeight: 17 }}>
            {[place.estimatedVisitMinutes != null ? `${lang === "tr" ? "Tahmini" : "Est."} ${formatVisitMinutes(place.estimatedVisitMinutes, lang)}` : null,
              distance != null ? `${distance.toLocaleString(lang === "tr" ? "tr-TR" : "en-GB", { maximumFractionDigits: 1 })} km` : null].filter(Boolean).join(" · ")}
          </Text>}
          <Text style={{ color: c.sage, fontSize: 10 }}>
            {titleCase(
              categories.find(
                (a) => a.id === (categoryId || place.categoryIds[0]),
              )?.label[lang] || "",
              lang,
            )}
          </Text>
          <Text
            numberOfLines={2}
            style={{ color: c.muted, fontSize: 11, lineHeight: 18 }}
          >
            {
              (categoryId ? place.activities[categoryId] : place.description)?.[
                lang
              ]
            }
          </Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${saved ? t.unsave : t.save}: ${titleCase(
          place.name,
          lang,
        )}`}
        onPress={() => toggleSave("places", place.id)}
        style={{ padding: 10 }}
      >
        <Icon
          name={saved ? "check" : "bookmark"}
          size={21}
          color={saved ? c.primary : c.muted}
        />
      </Pressable>
    </Card>
  );
}
