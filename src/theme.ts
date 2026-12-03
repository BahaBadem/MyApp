import { Platform } from "react-native";

export const palettes = {
  light: {
    bg: "#F8F5F0",
    surface: "#FFFFFF",
    text: "#302D28",
    muted: "#827B72",
    primary: "#B95E43",
    primarySoft: "#F2E3DB",
    border: "#EAE4DB",
    sage: "#697D61",
    sageSoft: "#E9EDE3",
    sand: "#F2EBDD",
    nav: "#FFFDFA",
  },
  dark: {
    bg: "#201F1C",
    surface: "#2C2A26",
    text: "#F2EDE4",
    muted: "#B6AEA2",
    primary: "#E79A7E",
    primarySoft: "#49342C",
    border: "#423E37",
    sage: "#B4C6A7",
    sageSoft: "#343E2E",
    sand: "#39332A",
    nav: "#282622",
  },
};
export type Colors = typeof palettes.light;
export const serif = Platform.select({
  ios: "Georgia",
  android: "serif",
  default: "Georgia",
});
export const shadow = {
  shadowColor: "#493A26",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.05,
  shadowRadius: 22,
  elevation: 2,
};
