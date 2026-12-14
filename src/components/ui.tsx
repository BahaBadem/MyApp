import React, { useState } from "react";
import {
  ImageBackground,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { Icon, type IconName } from "./Icon";
import { useGezgin } from "../state/GezginContext";
import { serif, shadow } from "../theme";
import { titleCase } from "../utils/text";

export function Label({
  children,
  color,
  style,
}: {
  children: React.ReactNode;
  color?: string;
  style?: StyleProp<TextStyle>;
}) {
  const { colors: c, language } = useGezgin();
  return (
    <Text
      style={[
        {
          color: color || c.muted,
          fontSize: 10,
          fontWeight: "700",
          letterSpacing: 1.7,
        },
        style,
      ]}
    >
      {typeof children === "string" ? titleCase(children, language) : children}
    </Text>
  );
}
export function Heading({
  title,
  subtitle,
  small = false,
}: {
  title: string;
  subtitle?: string;
  small?: boolean;
}) {
  const { colors: c, language } = useGezgin();
  return (
    <View style={{ gap: 9, marginBottom: small ? 18 : 25 }}>
      <Text
        style={{
          color: c.text,
          fontFamily: serif,
          fontSize: small ? 25 : 33,
          lineHeight: small ? 34 : 43,
          letterSpacing: -1,
        }}
      >
        {titleCase(title, language)}
      </Text>
      {!!subtitle && (
        <Text style={{ color: c.muted, fontSize: 13, lineHeight: 23 }}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}
export function SectionTitle({
  title,
  subtitle,
  action,
  onAction,
}: {
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
}) {
  const { colors: c, language } = useGezgin();
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 8,
        alignItems: "center",
        marginBottom: 18,
      }}
    >
      <View style={{ flex: 1, gap: 5 }}>
        <Text
          style={{
            fontSize: 22,
            fontFamily: serif,
            color: c.text,
            letterSpacing: -0.5,
          }}
        >
          {titleCase(title, language)}
        </Text>
        {!!subtitle && (
          <Text style={{ color: c.muted, fontSize: 12, lineHeight: 19 }}>
            {subtitle}
          </Text>
        )}
      </View>
      {!!action && (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          style={({ pressed }) => ({
            opacity: pressed ? 0.6 : 1,
            minHeight: 44,
            justifyContent: "center",
            flexDirection: "row",
            alignItems: "center",
            gap: 2,
          })}
        >
          <Text style={{ color: c.primary, fontSize: 12, fontWeight: "600" }}>
            {titleCase(action, language)}
          </Text>
          <Icon name="chevron" size={18} color={c.primary} />
        </Pressable>
      )}
    </View>
  );
}
export function RoundButton({
  icon,
  onPress,
  label,
  filled = false,
  size = 44,
}: {
  icon: IconName;
  onPress: () => void;
  label: string;
  filled?: boolean;
  size?: number;
}) {
  const { colors: c, language } = useGezgin();
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: filled ? c.primary : c.surface,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: filled ? 0 : 1,
        borderColor: c.border,
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <Icon name={icon} size={21} color={filled ? "#FFFFFF" : c.text} />
    </Pressable>
  );
}
export function Button({
  title,
  onPress,
  icon,
  secondary = false,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  icon?: IconName;
  secondary?: boolean;
  disabled?: boolean;
}) {
  const { colors: c, language } = useGezgin();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: secondary ? c.primarySoft : c.primary,
        borderRadius: 16,
        minHeight: 50,
        paddingHorizontal: 17,
        paddingVertical: 13,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
        opacity: disabled ? 0.5 : pressed ? 0.75 : 1,
      })}
    >
      {!!icon && (
        <Icon name={icon} size={21} color={secondary ? c.primary : "#FFFFFF"} />
      )}
      <Text
        style={{
          color: secondary ? c.primary : "#FFFFFF",
          fontSize: 13,
          fontWeight: "600",
        }}
      >
        {titleCase(title, language)}
      </Text>
    </Pressable>
  );
}
export function Chip({
  title,
  icon,
  selected = false,
  onPress,
}: {
  title: string;
  icon?: IconName;
  selected?: boolean;
  onPress?: () => void;
}) {
  const { colors: c, language } = useGezgin();
  const content = (
    <>
      {!!icon && (
        <Icon name={icon} size={17} color={selected ? c.primary : c.muted} />
      )}
      <Text
        style={{
          color: selected ? c.primary : c.muted,
          fontSize: 12,
          fontWeight: selected ? "600" : "400",
        }}
      >
        {titleCase(title, language)}
      </Text>
    </>
  );
  const style: ViewStyle = {
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
    borderRadius: 30,
    paddingHorizontal: 13,
    paddingVertical: 10,
    backgroundColor: selected ? c.primarySoft : c.surface,
    borderWidth: 1,
    borderColor: selected ? c.primary : c.border,
    minHeight: 40,
  };
  return onPress ? (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={style}
    >
      {content}
    </Pressable>
  ) : (
    <View style={style}>{content}</View>
  );
}
export function Photo({
  uri,
  children,
  style,
  dim = false,
}: {
  uri: string;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  dim?: boolean;
}) {
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const failed = !uri.trim() || failedUri === uri;
  return (
    <ImageBackground
      source={failed ? undefined : { uri }}
      onError={() => setFailedUri(uri)}
      style={[
        {
          backgroundColor: "#7C9187",
          overflow: "hidden",
          justifyContent: "flex-end",
        },
        style,
      ]}
      resizeMode="cover"
    >
      {failed && (
        <View style={StyleSheet.absoluteFill}>
          <View
            style={{
              position: "absolute",
              width: 260,
              height: 260,
              borderRadius: 130,
              backgroundColor: "#B0BDA0",
              top: -80,
              right: -60,
            }}
          />
          <View
            style={{
              position: "absolute",
              width: 460,
              height: 160,
              borderRadius: 100,
              backgroundColor: "#4F756A",
              bottom: -30,
              left: -40,
              transform: [{ rotate: "-15deg" }],
            }}
          />
          <View
            style={{ position: "absolute", alignSelf: "center", top: "25%" }}
          >
            <Icon name="districts" color="#E4E9D5" size={70} />
          </View>
        </View>
      )}
      {dim && (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: "rgba(24,32,25,0.25)" },
            Platform.OS === "web"
              ? ({
                  backgroundImage:
                    "linear-gradient(0deg, rgba(16,31,28,.77), transparent 85%)",
                } as ViewStyle)
              : {},
          ]}
        />
      )}
      {children}
    </ImageBackground>
  );
}
export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors: c, language } = useGezgin();
  return (
    <View
      style={[
        {
          backgroundColor: c.surface,
          borderRadius: 22,
          borderWidth: 1,
          borderColor: c.border,
          overflow: "hidden",
        },
        shadow,
        style,
      ]}
    >
      {children}
    </View>
  );
}
export function Empty({
  title,
  hint,
  icon = "bookmark",
  children,
}: {
  title: string;
  hint?: string;
  icon?: IconName;
  children?: React.ReactNode;
}) {
  const { colors: c, language } = useGezgin();
  return (
    <View
      style={{
        alignItems: "center",
        paddingVertical: 35,
        paddingHorizontal: 12,
        gap: 16,
      }}
    >
      <View
        style={{
          width: 70,
          height: 70,
          borderRadius: 25,
          backgroundColor: c.primarySoft,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name={icon} size={32} color={c.primary} />
      </View>
      <Text
        style={{
          fontFamily: serif,
          fontSize: 23,
          textAlign: "center",
          color: c.text,
        }}
      >
        {titleCase(title, language)}
      </Text>
      {!!hint && (
        <Text
          style={{
            fontSize: 13,
            lineHeight: 24,
            color: c.muted,
            textAlign: "center",
            maxWidth: 330,
          }}
        >
          {hint}
        </Text>
      )}
      {children}
    </View>
  );
}
export function BackRow({
  onPress,
  label,
}: {
  onPress: () => void;
  label: string;
}) {
  const { colors: c, t, language } = useGezgin();
  return (
    <View
      style={{
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        marginBottom: 22,
      }}
    >
      <RoundButton icon="back" onPress={onPress} label={t.back} />
      <Text style={{ fontSize: 12, color: c.muted }}>
        {titleCase(label, language)}
      </Text>
    </View>
  );
}
