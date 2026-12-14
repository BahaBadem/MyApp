import React from "react";
import { Pressable, Switch, Text, View } from "react-native";
import { useGezgin } from "../state/GezginContext";
import { Icon, type IconName } from "../components/Icon";
import { Button, Card, Heading, Label } from "../components/ui";
import { serif } from "../theme";
import { titleCase } from "../utils/text";
import type { Language } from "../data/catalog";
import appConfig from "../../app.json";

export default function SettingsScreen() {
  const {
    colors: c,
    language: lang,
    t,
    state,
    profile,
    isAdmin,
    setState,
    openAuth,
    setSheet,
    logout,
  } = useGezgin();
  return (
    <>
      <Heading title={t.settingsTitle} subtitle={t.settingsSubtitle} />
      <Card style={{ padding: 22, marginBottom: 29 }}>
        <View
          style={{
            flexDirection: "row",
            gap: 15,
            alignItems: "center",
            marginBottom: 18,
          }}
        >
          <View
            style={{
              width: 57,
              height: 57,
              backgroundColor: c.primarySoft,
              borderRadius: 21,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="person" color={c.primary} size={31} />
          </View>
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={{ color: c.text, fontSize: 21, fontFamily: serif }}>
              {profile?.displayName || t.guest}
            </Text>
            <Text style={{ color: c.muted, fontSize: 11, lineHeight: 18 }}>
              {profile ? (isAdmin ? "Admin" : t.localProfile) : t.guestHint}
            </Text>
          </View>
        </View>
        {!profile ? (
          <Button title={t.signIn} icon="person" onPress={openAuth} />
        ) : (
          <Button title={t.logout} secondary icon="logout" onPress={logout} />
        )}
      </Card>
      <Label style={{ marginBottom: 12 }}>{t.appearance}</Label>
      <Card style={{ marginBottom: 26 }}>
        <SettingRow icon="moon" title={t.darkMode} subtitle={t.darkHint}>
          <Switch
            accessibilityLabel={t.darkMode}
            value={state.dark}
            onValueChange={(value) =>
              setState((prev) => ({ ...prev, dark: value }))
            }
            trackColor={{ false: c.border, true: c.sage }}
            thumbColor="#FFFFFF"
          />
        </SettingRow>
        <View
          style={{ height: 1, backgroundColor: c.border, marginHorizontal: 20 }}
        />
        <SettingRow icon="globe" title={t.language}>
          <View style={{ flexDirection: "row", gap: 5 }}>
            {(["tr", "en"] as Language[]).map((value) => (
              <Pressable
                key={value}
                accessibilityRole="button"
                accessibilityLabel={value === "tr" ? "Türkçe" : "English"}
                accessibilityState={{ selected: lang === value }}
                onPress={() =>
                  setState((prev) => ({ ...prev, language: value }))
                }
                style={{
                  padding: 11,
                  minHeight: 42,
                  borderRadius: 11,
                  backgroundColor: lang === value ? c.primarySoft : c.bg,
                }}
              >
                <Text
                  style={{
                    color: lang === value ? c.primary : c.muted,
                    fontSize: 11,
                    fontWeight: "600",
                  }}
                >
                  {value.toUpperCase()}
                </Text>
              </Pressable>
            ))}
          </View>
        </SettingRow>
      </Card>
      <Label style={{ marginBottom: 12 }}>{t.information}</Label>
      <Card>
        <SettingRow icon="info" title={t.version}>
          <Text style={{ color: c.muted, fontSize: 12 }}>
            {appConfig.expo.version}
          </Text>
        </SettingRow>
        <SettingRow
          icon="compass"
          title={t.about}
          subtitle={t.aboutHint}
          onPress={() =>
            setSheet({ type: "info", title: t.about, body: t.aboutBody })
          }
        />
        <SettingRow
          icon="shield"
          title={t.privacy}
          subtitle={t.privacyHint}
          onPress={() =>
            setSheet({ type: "info", title: t.privacy, body: t.privacyBody })
          }
        />
      </Card>
      <View style={{ marginTop: 16 }}>
        <Card>
          <SettingRow
            icon="camera"
            title={lang === "tr" ? "Görsel kaynakları" : "Photo credits"}
            subtitle="Wikimedia Commons"
            onPress={() => setSheet({ type: "credits" })}
          />
        </Card>
      </View>
      <View style={{ marginTop: 29, alignItems: "center", gap: 8 }}>
        <Text
          style={{
            fontFamily: serif,
            fontSize: 28,
            color: c.primary,
            fontWeight: "700",
          }}
        >
          gezgin.
        </Text>
        <Text style={{ color: c.muted, fontSize: 11 }}>
          {t.prototype} · v{appConfig.expo.version}
        </Text>
        <Text
          style={{
            color: c.muted,
            fontSize: 11,
            lineHeight: 19,
            textAlign: "center",
          }}
        >
          {t.prototypeHint}
        </Text>
      </View>
    </>
  );
}
function SettingRow({
  icon,
  title,
  subtitle,
  children,
  onPress,
}: {
  icon: IconName;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  onPress?: () => void;
}) {
  const { colors: c, language } = useGezgin();
  const content = (
    <>
      <Icon name={icon} color={c.sage} size={23} />
      <View style={{ flex: 1, gap: 5 }}>
        <Text style={{ color: c.text, fontSize: 13, fontWeight: "500" }}>
          {titleCase(title, language)}
        </Text>
        {!!subtitle && (
          <Text style={{ color: c.muted, fontSize: 11, lineHeight: 18 }}>
            {subtitle}
          </Text>
        )}
      </View>
      {children ||
        (!!onPress && <Icon name="chevron" color={c.muted} size={21} />)}
    </>
  );
  const style = {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    padding: 20,
    gap: 14,
    minHeight: 76,
  };
  return onPress ? (
    <Pressable accessibilityRole="button" onPress={onPress} style={style}>
      {content}
    </Pressable>
  ) : (
    <View style={style}>{content}</View>
  );
}
