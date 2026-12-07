import { Platform, StyleSheet, View } from "react-native";
import type { ComponentType, ReactNode } from "react";

import { colors } from "@/lib/theme";

type Props = {
  latitude: number;
  longitude: number;
  name: string;
};

type MapsModule = {
  default: ComponentType<{
    style?: object;
    initialRegion: {
      latitude: number;
      longitude: number;
      latitudeDelta: number;
      longitudeDelta: number;
    };
    children?: ReactNode;
  }>;
  Marker: ComponentType<{
    coordinate: { latitude: number; longitude: number };
    title?: string;
    pinColor?: string;
  }>;
};

export function ClubMap({ latitude, longitude, name }: Props) {
  if (Platform.OS === "web") {
    return null;
  }

  const maps = loadReactNativeMaps();
  const MapView = maps.default;
  const { Marker } = maps;

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker coordinate={{ latitude, longitude }} title={name} pinColor={colors.accent} />
      </MapView>
    </View>
  );
}

function loadReactNativeMaps(): MapsModule {
  if (Platform.OS === "web") {
    throw new Error("react-native-maps n'est pas pris en charge sur le web");
  }
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require("react-native-maps") as MapsModule;
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  map: {
    width: "100%",
    height: 200,
  },
});
