import { useEffect, useState } from "react";
import { Platform } from "react-native";
import * as Location from "expo-location";

export type Coords = { latitude: number; longitude: number };

export function useUserLocation() {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [permission, setPermission] = useState<"undetermined" | "granted" | "denied">(
    "undetermined",
  );

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (cancelled) return;
      if (status !== "granted") {
        setPermission("denied");
        return;
      }
      setPermission("granted");
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      if (!cancelled) {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      }
    })().catch(() => {
      if (!cancelled) setPermission("denied");
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { coords, permission };
}

export function distanceKm(from: Coords, to: Coords): number {
  const earthRadius = 6371;
  const dLat = toRadians(to.latitude - from.latitude);
  const dLon = toRadians(to.longitude - from.longitude);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) *
      Math.cos(toRadians(to.latitude)) *
      Math.sin(dLon / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.sqrt(a));
}

export function formatDistance(km: number | null): string {
  if (km === null) return "distance inconnue";
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1).replace(".", ",")} km`;
}

export function mapsUrl(club: { name: string; address: string; latitude: number | null; longitude: number | null }): string {
  if (Platform.OS === "web") {
    const query =
      club.latitude !== null && club.longitude !== null
        ? `${club.latitude},${club.longitude}`
        : `${club.name} ${club.address}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }
  if (club.latitude !== null && club.longitude !== null) {
    const scheme = Platform.OS === "ios" ? "maps" : "geo";
    const url =
      Platform.OS === "ios"
        ? `${scheme}:?daddr=${club.latitude},${club.longitude}&q=${encodeURIComponent(club.name)}`
        : `${scheme}:${club.latitude},${club.longitude}?q=${encodeURIComponent(club.name)}`;
    return url;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${club.name} ${club.address}`,
  )}`;
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}
