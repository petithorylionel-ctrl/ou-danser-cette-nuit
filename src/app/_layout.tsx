import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ClubsProvider } from "@/lib/clubs";
import { colors } from "@/lib/theme";

export default function RootLayout() {
  return (
    <ClubsProvider>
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
