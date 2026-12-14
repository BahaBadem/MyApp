import React, { useEffect, useState } from "react";
import { Pressable, Text, View, useWindowDimensions } from "react-native";
import { useGezgin } from "../state/GezginContext";
import { Icon } from "../components/Icon";
import { Button, Label, Photo, SectionTitle } from "../components/ui";
import { ArticleCard } from "../components/content";
import { serif } from "../theme";
import { titleCase } from "../utils/text";
import {
  getIstanbulWeather,
  weatherKind,
  type Weather,
} from "../services/weather";

export default function HomeScreen() {
  const {
    colors: c,
    language: lang,
    t,
    articles,
    categories, districts, homeContent: home, isAdmin, setSheet,
    navigate,
    setDetail,
  } = useGezgin();
  const featured = districts.find((d) => d.id === home.district_id);
  const activity = categories.find((c) => c.id === home.category_id);
  const { width } = useWindowDimensions();
  const wide = width >= 760;
  const [now, setNow] = useState(new Date());
  const [weather, setWeather] = useState<Weather | null>(null);
  const [weatherStatus, setWeatherStatus] = useState<
    "loading" | "ready" | "error"
  >("loading");
  const [revision, setRevision] = useState(0);
  const columnCount = wide ? 9 : 3;
  const tileWidth =
    (Math.min(width, 1080) - (wide ? 64 : 44) - (columnCount - 1) * 9) /
    columnCount;
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = setTimeout(() => {
      if (active) {
        setWeatherStatus("error");
        controller.abort();
      }
    }, 8000);
    setWeatherStatus("loading");
    getIstanbulWeather(controller.signal)
      .then((value) => {
        if (active) {
          setWeather(value);
          setWeatherStatus("ready");
        }
      })
      .catch(() => {
        if (active) setWeatherStatus("error");
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      controller.abort();
      clearTimeout(timer);
    };
  }, [revision]);

  return (
    <>
      {isAdmin && <View style={{ marginBottom: 16 }}><Button title={t.editContent} secondary icon="edit" onPress={() => setSheet({ type: "editContent", target: "home" })} /></View>}
      <View
        style={{
          backgroundColor: c.surface,
          borderWidth: 1,
          borderColor: c.border,
          borderRadius: 18,
          paddingHorizontal: 17,
          paddingVertical: 14,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <View style={{ flex: 1, gap: 5 }}>
          <Text style={{ color: c.text, fontSize: 12, fontWeight: "600" }}>
            {now.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", {
              day: "numeric",
              month: "long",
              weekday: "long",
              timeZone: "Europe/Istanbul",
            })}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
            <Icon name="clock" size={12} color={c.muted} />
            <Text
              accessibilityLabel={t.clockLabel}
              style={{ color: c.muted, fontSize: 11 }}
            >
              {now.toLocaleTimeString(lang === "tr" ? "tr-TR" : "en-GB", {
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "Europe/Istanbul",
              })}{" "}
              · İstanbul
            </Text>
          </View>
        </View>
        <View style={{ width: 1, height: 32, backgroundColor: c.border }} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${t.refresh}: ${t.weatherSource}`}
          onPress={() => setRevision((value) => value + 1)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 9,
            maxWidth: "46%",
            minHeight: 43,
          }}
        >
          <Icon
            name={weather?.code === 0 ? "sun" : "cloud"}
            size={31}
            color="#BD9756"
          />
          <View style={{ gap: 3 }}>
            {weatherStatus === "ready" && weather ? (
              <>
                <Text
                  style={{ color: c.text, fontSize: 21, fontWeight: "500" }}
                >
                  {weather.temperature}°<Text style={{ fontSize: 11 }}> C</Text>
                </Text>
                <Text style={{ color: c.muted, fontSize: 10 }}>
                  {t[weatherKind(weather.code)]}
                </Text>
              </>
            ) : (
              <Text
                style={{
                  color: c.muted,
                  fontSize: 10,
                  lineHeight: 16,
                  maxWidth: 115,
                }}
              >
                {weatherStatus === "loading"
                  ? t.weatherLoading
                  : t.weatherError}
              </Text>
            )}
          </View>
        </Pressable>
      </View>

      <View style={{ marginTop: 29, marginBottom: 25, gap: 11 }}>
        <Label color={c.sage}>{home.greeting[lang]}</Label>
        <Text
          style={{
            fontFamily: serif,
            color: c.text,
            fontSize: wide ? 45 : 34,
            lineHeight: wide ? 57 : 44,
            letterSpacing: -1.2,
          }}
        >
          {titleCase(home.title[lang], lang)}
        </Text>
        <Text style={{ color: c.muted, fontSize: 13, lineHeight: 22 }}>
          {home.subtitle[lang]}
        </Text>
      </View>

      <View
        style={{
          flexDirection: wide ? "row" : "column",
          gap: 17,
          marginBottom: 31,
        }}
      >
        <Pressable
          accessibilityRole="button"
          disabled={!featured}
          accessibilityState={{ disabled: !featured }}
          accessibilityLabel={`${titleCase(t.discoverDistrict, lang)}: ${featured?.name || ""}`}
          onPress={() => setDetail({ type: "district", id: home.district_id })}
          style={({ pressed }) => ({
            flex: wide ? 1.6 : undefined,
            opacity: pressed ? 0.87 : 1,
          })}
        >
          <Photo
            uri={featured?.image || ""}
            dim
            style={{ height: wide ? 300 : 250, borderRadius: 25 }}
          >
            <View
              style={{
                position: "absolute",
                top: 18,
                left: 19,
                backgroundColor: "#FFFDF7",
                borderRadius: 22,
                paddingVertical: 8,
                paddingHorizontal: 12,
                flexDirection: "row",
                gap: 6,
                alignItems: "center",
              }}
            >
              <Icon name="compass" size={15} color="#A9553C" />
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "700",
                  color: "#865A43",
                  letterSpacing: 1.2,
                }}
              >
                {t.recommendedDistrict}
              </Text>
            </View>
            <View style={{ padding: 24 }}>
              <Text
                style={{
                  color: "#FFFFFF",
                  fontFamily: serif,
                  fontSize: 38,
                  letterSpacing: -1,
                }}
              >
                {featured?.name}
              </Text>
              <Text
                style={{
                  color: "#F7F3E8",
                  fontSize: 13,
                  lineHeight: 21,
                  marginTop: 6,
                }}
              >
                {featured?.subtitle[lang]}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 16,
                }}
              >
                <Text
                  style={{ color: "#FFFFFF", fontSize: 12, fontWeight: "600" }}
                >
                  {titleCase(t.discoverDistrict, lang)}
                </Text>
                <View
                  style={{
                    backgroundColor: "#FFFDF4",
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Icon name="arrow" size={19} color="#865A43" />
                </View>
              </View>
            </View>
          </Photo>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={!activity}
          accessibilityState={{ disabled: !activity }}
          accessibilityLabel={titleCase(home.activity_button[lang], lang)}
          onPress={() => setDetail({ type: "category", id: home.category_id })}
          style={({ pressed }) => ({
            flex: wide ? 1 : undefined,
            borderRadius: 25,
            backgroundColor: c.sageSoft,
            padding: 23,
            minHeight: wide ? 300 : 189,
            overflow: "hidden",
            opacity: pressed ? 0.8 : 1,
          })}
        >
          {[160, 210, 260].map((size) => (
            <View
              key={size}
              style={{
                position: "absolute",
                width: size,
                height: size,
                borderRadius: size / 2,
                borderWidth: 1,
                borderColor: c.sage,
                opacity: 0.12,
                right: 20 - size / 2,
                top: 65 - size / 2,
              }}
            />
          ))}
          <Label color={c.sage} style={{ fontSize: 8, letterSpacing: 1.2 }}>
            {t.recommendedActivity}
          </Label>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              flex: 1,
              marginTop: 15,
              gap: 8,
            }}
          >
            <Text
              style={{
                fontFamily: serif,
                color: c.text,
                fontSize: wide ? 31 : 27,
                lineHeight: 36,
                flex: 1,
                letterSpacing: -0.7,
              }}
            >
              {titleCase(home.activity_title[lang], lang)}
            </Text>
            <Icon name={activity?.icon || "compass"} size={wide ? 78 : 70} color={c.sage} />
          </View>
          {wide && (
            <Text
              style={{
                color: c.sage,
                fontSize: 12,
                lineHeight: 21,
                marginTop: 12,
                marginBottom: 17,
              }}
            >
              {home.activity_subtitle[lang]}
            </Text>
          )}
          <View
            style={{
              flexDirection: "row",
              gap: 7,
              alignItems: "center",
              marginTop: 17,
            }}
          >
            <Text style={{ color: c.sage, fontSize: 12, fontWeight: "600" }}>
              {titleCase(home.activity_button[lang], lang)}
            </Text>
            <Icon name="arrow" size={17} color={c.sage} />
          </View>
        </Pressable>
      </View>

      <SectionTitle title={t.moodTitle} subtitle={t.moodSubtitle} />
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 9,
          marginBottom: 31,
        }}
      >
        {categories.map((cat) => (
          <Pressable
            accessibilityRole="button"
            key={cat.id}
            onPress={() => setDetail({ type: "category", id: cat.id })}
            style={({ pressed }) => ({
              width: tileWidth,
              paddingVertical: 16,
              paddingHorizontal: 5,
              borderRadius: 18,
              borderWidth: 1,
              borderColor: c.border,
              backgroundColor: c.surface,
              alignItems: "center",
              gap: 10,
              opacity: pressed ? 0.65 : 1,
            })}
          >
            <View
              style={{
                width: 43,
                height: 43,
                borderRadius: 15,
                backgroundColor: cat.background,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Icon name={cat.icon} size={25} color={cat.color} />
            </View>
            <Text
              style={{
                color: c.text,
                fontSize: 11,
                lineHeight: 17,
                textAlign: "center",
              }}
            >
              {titleCase(cat.label[lang], lang)}
            </Text>
          </Pressable>
        ))}
      </View>

      <SectionTitle
        title={t.inspiration}
        subtitle={t.inspirationSubtitle}
        action={t.all}
        onAction={() => navigate("community")}
      />
      <View style={{ flexDirection: wide ? "row" : "column", gap: 15 }}>
        {articles.slice(0, 2).map((article) => (
          <View key={article.id} style={{ flex: 1 }}>
            <ArticleCard article={article} compact />
          </View>
        ))}
      </View>
      <View style={{ alignItems: "center", gap: 8, marginTop: 30 }}>
        <Icon name="compass" color={c.sage} size={24} />
        <Text style={{ fontSize: 11, color: c.muted, textAlign: "center" }}>
          {t.homeTiny}
        </Text>
        <Text style={{ fontSize: 9, color: c.muted, marginTop: 6 }}>
          {t.weatherSource}
        </Text>
      </View>
    </>
  );
}
