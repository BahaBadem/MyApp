import React, { useState } from "react";
import { Text, View, useWindowDimensions } from "react-native";
import { useGezgin } from "../state/GezginContext";
import { Button, Chip, Empty, Heading, Label } from "../components/ui";
import { ArticleCard } from "../components/content";

export default function CommunityScreen() {
  const { colors: c, language, t, articles, ownArticles, pendingArticles, profile, isAdmin, createStory, refreshData, loading, configured } = useGezgin();
  const [view, setView] = useState<"published" | "own" | "review">("published");
  const actualView = !profile ? "published" : view === "review" && !isAdmin ? "published" : view;
  const visible = actualView === "own" ? ownArticles : actualView === "review" ? pendingArticles : articles;
  const { width } = useWindowDimensions();
  return <>
    <Label color={c.sage} style={{ marginBottom: 13 }}>{language === "tr" ? "ŞEHRİN HİKÂYELERİ" : "STORIES OF THE CITY"}</Label>
    <Heading title={t.communityTitle} subtitle={t.communitySubtitle} />
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
      <Chip title={t.publishedStories} selected={actualView === "published"} onPress={() => setView("published")} />
      {!!profile && <Chip title={t.myStories} selected={actualView === "own"} onPress={() => setView("own")} />}
      {isAdmin && <Chip title={`${t.reviewRequests} (${pendingArticles.length})`} selected={actualView === "review"} onPress={() => setView("review")} />}
    </View>
    {configured && <View style={{ marginBottom: 18 }}><Button title={loading ? t.loadingData : t.refresh} disabled={loading} secondary onPress={() => void refreshData()} /></View>}
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 17 }}>
      {visible.map((article) => <View style={{ width: width >= 760 ? "48.8%" : "100%", gap: 8 }} key={article.id}>
        {actualView !== "published" && article.status && <Text style={{ color: c.primary, fontSize: 12 }}>{article.status === "published" ? t.publishedStatus : t[article.status]}</Text>}
        <ArticleCard article={article} />
      </View>)}
    </View>
    {visible.length === 0 && <Empty title={t.noStories} icon="book" />}
    <View style={{ marginTop: 23 }}><Button title={t.create} icon="edit" onPress={createStory} /></View>
  </>;
}
