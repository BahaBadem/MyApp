import React, { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { GezginProvider, useGezgin, type Tab } from "./state/GezginContext";
import { Icon, type IconName } from "./components/Icon";
import { Button, RoundButton } from "./components/ui";
import Sheets from "./components/Sheets";
import HomeScreen from "./screens/HomeScreen";
import DistrictsScreen, {
  CategoryDetail,
  DistrictDetail,
} from "./screens/DistrictsScreen";
import CommunityScreen from "./screens/CommunityScreen";
import SavedScreen from "./screens/SavedScreen";
import SettingsScreen from "./screens/SettingsScreen";
import { serif, shadow } from "./theme";

export default function GezginApp() {
  return (
    <GezginProvider>
      <AppShell />
    </GezginProvider>
  );
}

function AppShell() {
  const {
    state,
    ready,
    colors: c,
    t,
    tab,
    navigate,
    detail,
    setDetail,
    sheet,
    closeSheet,
    collection,
    setCollection,
    toast,
    configured, networkError, loading, catalogReady, refreshData,
  } = useGezgin();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const wide = width >= 760;
  const scroll = useRef<ScrollViewInstance>(null);
  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [tab, detail?.id, collection]);
  useEffect(() => {
    const listener = BackHandler.addEventListener("hardwareBackPress", () => {
      if (sheet) {
        closeSheet();
        return true;
      }
      if (detail) {
        setDetail(null);
        return true;
      }
      if (collection) {
        setCollection(null);
        return true;
      }
      if (tab !== "home") {
        navigate("home");
        return true;
      }
      return false;
    });
    return () => listener.remove();
  }, [sheet, detail, collection, tab]);
  if (!ready)
    return (
      <View
        style={{ flex: 1, justifyContent: "center", backgroundColor: c.bg }}
      >
        <ActivityIndicator color={c.primary} />
      </View>
    );

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar style={state.dark ? "light" : "dark"} />
      <View style={{ paddingTop: insets.top, backgroundColor: c.bg }}>
        <View
          style={{
            width: "100%",
            maxWidth: 1080,
            alignSelf: "center",
            height: 79,
            paddingHorizontal: wide ? 32 : 22,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Gezgin"
            onPress={() => navigate("home")}
            style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
          >
            <View
              style={{
                width: 37,
                height: 37,
                borderRadius: 13,
                backgroundColor: c.primarySoft,
                alignItems: "center",
                justifyContent: "center",
                transform: [{ rotate: "-8deg" }],
              }}
            >
              <Icon name="compass" size={28} color={c.primary} />
            </View>
            <Text
              style={{
                fontFamily: serif,
                fontSize: 31,
                fontWeight: "700",
                color: c.primary,
                letterSpacing: -1.8,
              }}
            >
              gezgin<Text style={{ color: c.sage }}>.</Text>
            </Text>
          </Pressable>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
            {wide && (
              <Text style={{ color: c.muted, fontSize: 12, marginRight: 5 }}>
                {t.brandLine}
              </Text>
            )}
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 7,
                borderRadius: 20,
                flexDirection: "row",
                alignItems: "center",
                gap: 4,
                backgroundColor: c.surface,
                borderWidth: 1,
                borderColor: c.border,
              }}
            >
              <Icon name="pin" size={15} color={c.sage} />
              <Text style={{ color: c.text, fontSize: 11 }}>İstanbul</Text>
            </View>
            <RoundButton
              icon="person"
              label={t.settings}
              onPress={() => navigate("settings")}
              size={38}
            />
          </View>
        </View>
      </View>

      <ScrollView
        ref={scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: wide ? 32 : 22,
          paddingTop: 17,
          paddingBottom: 35,
          width: "100%",
          maxWidth: 1080,
          alignSelf: "center",
        }}
      >
        {(!configured || networkError) && <View style={{ padding: 16, borderRadius: 15, backgroundColor: c.primarySoft, marginBottom: 20, gap: 10 }}>
          <Text accessibilityLiveRegion="polite" style={{ color: c.text, fontSize: 12, lineHeight: 21 }}>{!configured ? t.previewNotice : t.connectionError}</Text>
          {configured && <Button disabled={loading} title={loading ? t.loadingData : t.refresh} onPress={() => void refreshData()} secondary />}
        </View>}
        {!catalogReady ? <View style={{ padding: 30, alignItems: "center", gap: 15 }}>{(!networkError || loading) && <ActivityIndicator color={c.primary} />}<Text style={{ color: c.muted }}>{networkError ? t.connectionError : t.loadingData}</Text></View> : detail?.type === "district" ? (
          <DistrictDetail id={detail.id} />
        ) : detail?.type === "category" ? (
          <CategoryDetail id={detail.id} />
        ) : tab === "home" ? (
          <HomeScreen />
        ) : tab === "districts" ? (
          <DistrictsScreen />
        ) : tab === "community" ? (
          <CommunityScreen />
        ) : tab === "saved" ? (
          <SavedScreen />
        ) : (
          <SettingsScreen />
        )}
      </ScrollView>

      <BottomNav />
      {!!toast && (
        <View
          pointerEvents="none"
          accessibilityLiveRegion="polite"
          style={{
            position: "absolute",
            bottom: 104 + insets.bottom,
            alignSelf: "center",
            maxWidth: "90%",
            backgroundColor: state.dark ? "#DFE7D8" : "#3B4B38",
            paddingHorizontal: 18,
            paddingVertical: 13,
            borderRadius: 15,
            ...shadow,
          }}
        >
          <Text
            style={{
              color: state.dark ? "#2F3D29" : "#FFFFFF",
              fontSize: 13,
              lineHeight: 21,
            }}
          >
            {toast}
          </Text>
        </View>
      )}
      <Sheets />
    </View>
  );
}

function BottomNav() {
  const { colors: c, t, tab, navigate, state, profile } = useGezgin();
  const insets = useSafeAreaInsets();
  const savedCount = Object.values(state.saved).reduce(
    (total, ids) => total + ids.length,
    0,
  );
  const tabs: { id: Tab; icon: IconName }[] = [
    { id: "saved", icon: "bookmark" },
    { id: "districts", icon: "districts" },
    { id: "home", icon: "home" },
    { id: "community", icon: "community" },
    { id: "settings", icon: "settings" },
  ];
  return (
    <View
      style={{
        backgroundColor: c.nav,
        borderTopWidth: 1,
        borderColor: c.border,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        paddingBottom: Math.max(insets.bottom, 11),
        ...shadow,
      }}
    >
      <View
        accessibilityRole="tablist"
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingTop: 9,
          paddingHorizontal: 7,
          width: "100%",
          maxWidth: 650,
          alignSelf: "center",
        }}
      >
        {tabs.map((item) => (
          <Pressable
            accessibilityRole="tab"
            accessibilityLabel={t[item.id]}
            accessibilityState={{ selected: tab === item.id }}
            key={item.id}
            onPress={() => navigate(item.id)}
            style={({ pressed }) => ({
              flex: 1,
              minHeight: 58,
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              opacity: pressed ? 0.65 : 1,
            })}
          >
            {item.id === "home" ? (
              <View
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 29,
                  marginTop: -27,
                  backgroundColor: c.primary,
                  borderWidth: 5,
                  borderColor: c.bg,
                  alignItems: "center",
                  justifyContent: "center",
                  ...shadow,
                }}
              >
                <Icon name="home" color="#FFFFFF" size={26} />
              </View>
            ) : (
              <View>
                <Icon
                  name={item.icon}
                  color={tab === item.id ? c.primary : c.muted}
                  size={23}
                />
                {item.id === "saved" && !!profile && savedCount > 0 && (
                  <View
                    style={{
                      position: "absolute",
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: c.primary,
                      top: 0,
                      right: -1,
                    }}
                  />
                )}
              </View>
            )}
            <Text
              numberOfLines={1}
              style={{
                color: tab === item.id ? c.primary : c.muted,
                fontSize: 10,
                fontWeight: tab === item.id ? "700" : "400",
              }}
            >
              {t[item.id]}
            </Text>
            {tab === item.id && item.id !== "home" && (
              <View
                style={{
                  position: "absolute",
                  width: 4,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: c.primary,
                  bottom: -2,
                }}
              />
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );
}
