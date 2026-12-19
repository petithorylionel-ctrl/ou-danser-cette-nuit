import Head from "expo-router/head";
import { useEffect } from "react";
import { Platform } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ClubsProvider } from "@/lib/clubs";
import { colors } from "@/lib/theme";

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS !== "web") return;
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);

  return (
    <ClubsProvider>
      <Head>
        <meta name="theme-color" content={colors.background} />
        <meta name="color-scheme" content="dark" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icone-danseuse-apple.png" />
        <style>{`
          a, a:visited { color: ${colors.accent} !important; }
          html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
          * { overflow-wrap: anywhere; }
          .leaflet-tooltip {
            background: transparent;
            border: none;
            box-shadow: none;
            color: #ffffff;
            font-family: Verdana, Geneva, sans-serif;
            font-size: 10.5px;
            font-weight: 500;
            padding: 0;
            pointer-events: none;
            text-shadow: -1px -1px 1px #0b0b12, 1px -1px 1px #0b0b12, -1px 1px 1px #0b0b12, 1px 1px 1px #0b0b12, 0 0 4px #0b0b12;
          }
          .leaflet-tooltip-top:before,
          .leaflet-tooltip-right:before,
          .leaflet-tooltip-bottom:before,
          .leaflet-tooltip-left:before { display: none; }
          .leaflet-popup-content-wrapper { border-radius: 10px; }
          .leaflet-popup-content { margin: 10px 14px; font-family: Verdana, Geneva, sans-serif; }
          .leaflet-popup-content a { color: ${colors.accent}; }
        `}</style>
      </Head>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Où danser cette nuit ?" }} />
        <Stack.Screen name="club/[id]" options={{ title: "Détails" }} />
        <Stack.Screen name="form" options={{ title: "Nouvelle discothèque" }} />
      </Stack>
    </ClubsProvider>
  );
}
