import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { ActivityIndicator, View } from "react-native";
import GezginApp from "./src/GezginApp";

export default function App() {
  const [loaded, error] = useFonts({
    GezginSymbols: require("./assets/fonts/MaterialSymbols.ttf"),
  });
  if (!loaded && !error)
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#F8F5F0",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator color="#B95E43" />
      </View>
    );
  return (
    <SafeAreaProvider>
      <GezginApp />
    </SafeAreaProvider>
  );
}
