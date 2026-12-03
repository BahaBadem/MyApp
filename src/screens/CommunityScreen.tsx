import React from "react";
import { View, useWindowDimensions } from "react-native";
import { useGezgin } from "../state/GezginContext";
import { Button, Heading, Label } from "../components/ui";
import { ArticleCard } from "../components/content";

export default function CommunityScreen() {
  const { colors: c, language, t, articles, createStory } = useGezgin();
  const { width } = useWindowDimensions();
  return (
    <>
      <Label color={c.sage} style={{ marginBottom: 13 }}>
        {language === "tr" ? "ŞEHRİN HİKÂYELERİ" : "STORIES OF THE CITY"}
      </Label>
      <Heading title={t.communityTitle} subtitle={t.communitySubtitle} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 17 }}>
        {articles.map((article) => (
          <View
            style={{ width: width >= 760 ? "48.8%" : "100%" }}
            key={article.id}
          >
            <ArticleCard article={article} />
          </View>
        ))}
      </View>
      <View style={{ marginTop: 23 }}>
        <Button title={t.create} icon="edit" onPress={createStory} />
      </View>
    </>
  );
}
