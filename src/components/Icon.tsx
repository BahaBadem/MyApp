import React from "react";
import { Text } from "react-native";

const glyphs = {
  home: "\ue88a",
  community: "\ue0bf",
  districts: "\ue7f1",
  settings: "\ue8b8",
  bookmark: "\ue866",
  compass: "\ue87a",
  pin: "\ue0c8",
  arrow: "\ue5c8",
  back: "\ue5c4",
  chevron: "\ue5cc",
  close: "\ue5cd",
  search: "\ue8b6",
  sun: "\ue430",
  cloud: "\ue2bd",
  rain: "\uf176",
  bicycle: "\ue52f",
  nature: "\uea99",
  landscape: "\ue3f7",
  fishing: "\uea10",
  history: "\uea40",
  museum: "\uea36",
  camera: "\ue412",
  coast: "\ue56e",
  park: "\uea63",
  person: "\ue7fd",
  plus: "\ue145",
  moon: "\ue51c",
  globe: "\ue894",
  info: "\ue88e",
  logout: "\ue9ba",
  check: "\ue5ca",
  edit: "\ue3c9",
  clock: "\ue8b5",
  heart: "\ue87e",
  book: "\ue865",
  external: "\ue89e",
  shield: "\ue9e0",
  mail: "\ue0be",
  refresh: "\ue5d5",
  filter: "\ue429",
  leaf: "\uea35",
  delete: "\ue872",
  walk: "\ue536",
  coffee: "\ue541",
  help: "\ue887",
};
export type IconName = keyof typeof glyphs;

export function Icon({
  name,
  size = 23,
  color = "#302D28",
}: {
  name: IconName;
  size?: number;
  color?: string;
}) {
  return (
    <Text
      accessible={false}
      allowFontScaling={false}
      style={{
        fontFamily: "GezginSymbols",
        fontSize: size,
        lineHeight: size * 1.15,
        color,
      }}
    >
      {glyphs[name]}
    </Text>
  );
}
