import { Link, Stack } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useClubs } from "@/lib/clubs";
import { distanceKm, formatDistance, useUserLocation } from "@/lib/geo";
import { latestClosing } from "@/lib/hours";
import { openState, type OpenState } from "@/lib/opening";
import { colors, radius, spacing } from "@/lib/theme";
import type { Club } from "@/types";

const PAD = 9;

const stateColors: Record<OpenState, string> = {
  open: "#3fbf6f",
  closing: "#f5a623",
  closed: colors.accent,
  unknown: colors.textDim,
};

export default function CarteScreen() {
  const { clubs, loading } = useClubs();
  const { coords, permission } = useUserLocation();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const plotted = useMemo(() => {
    const located = clubs.filter(
      (club) => club.latitude !== null && club.longitude !== null,
    );
    if (located.length === 0) return { userPoint: null, venues: [] };

    const lats = located.map((club) => club.latitude as number);
    const lons = located.map((club) => club.longitude as number);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLon = Math.min(...lons);
    const maxLon = Math.max(...lons);
    const cosLat = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180));

    const spanX = Math.max((maxLon - minLon) * cosLat, 0.005);
    const spanY = Math.max(maxLat - minLat, 0.005);
    const scale = Math.min((100 - 2 * PAD) / spanX, (100 - 2 * PAD) / spanY);

    const project = (latitude: number, longitude: number) => {
      const x = (longitude - minLon) * cosLat;
      const y = maxLat - latitude;
      const left = clamp(50 + (x - spanX / 2) * scale);
      const top = clamp(50 + (y - spanY / 2) * scale);
      return { left, top };
    };

    const userPoint =
      coords && coords.latitude >= minLat - 0.05 && coords.latitude <= maxLat + 0.05 &&
      coords.longitude >= minLon - 0.08 && coords.longitude <= maxLon + 0.08
        ? project(coords.latitude, coords.longitude)
        : null;

    return {
      userPoint,
      venues: located.map((club) => ({
        club,
        point: project(club.latitude as number, club.longitude as number),
      })),
    };
  }, [clubs, coords]);

  const missing = clubs.filter(
    (club) => club.latitude === null || club.longitude === null,
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Carte des lieux" }} />
      {loading ? (
        <Text style={styles.placeholder}>Chargement…</Text>
      ) : plotted.venues.length === 0 ? (
        <Text style={styles.placeholder}>
          Aucun lieu positionné pour l&apos;instant.{"\n"}
          Rechargez les lots depuis l&apos;écran Importer.
        </Text>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.plan}>
            {plotted.userPoint ? (
              <View
                style={[styles.userDot, { left: `${plotted.userPoint.left}%`, top: `${plotted.userPoint.top}%` }]}
              >
                <View style={styles.userPin} />
                <Text style={styles.userLabel}>Vous</Text>
              </View>
            ) : null}
            {plotted.venues.map(({ club, point }) => (
              <Point key={club.id} club={club} point={point} userCoords={coords} now={now} />
            ))}
          </View>
          <Text style={styles.legend}>
            <Text style={{ color: stateColors.open }}>●</Text> ouvert ·{" "}
            <Text style={{ color: stateColors.closing }}>●</Text> dernière entrée ·{" "}
            <Text style={{ color: stateColors.closed }}>●</Text> fermé ·{" "}
            <Text style={{ color: stateColors.unknown }}>●</Text> horaire inconnu
            {plotted.userPoint ? " · ○ vous êtes ici" : ""}
          </Text>
          <Text style={styles.legend}>
            🌙 = ferme tard (4h ou plus) · couleurs mises à jour chaque minute
          </Text>
          {permission === "denied" ? (
            <Text style={styles.legend}>
              Position non disponible : activez la localisation pour voir les distances.
            </Text>
          ) : null}
          {missing.length > 0 ? (
            <View style={styles.missingBox}>
              <Text style={styles.missingTitle}>Non positionnés sur le plan</Text>
              <Text style={styles.missingText}>
                {missing.map((club) => club.name).join(" · ")}
              </Text>
            </View>
          ) : null}
        </ScrollView>
      )}
    </View>
  );
}

function Point({
  club,
  point,
  userCoords,
  now,
}: {
  club: Club;
  point: { left: number; top: number };
  userCoords: { latitude: number; longitude: number } | null;
  now: Date;
}) {
  const late = latestClosing(club.openingHours) !== null;
  const state = openState(club.openingHours, now);
  const distance =
    userCoords && club.latitude !== null && club.longitude !== null
      ? formatDistance(
          distanceKm(userCoords, { latitude: club.latitude, longitude: club.longitude }),
        )
      : null;

  return (
    <Link
      href={`/club/${club.id}`}
      asChild
      style={{ left: `${point.left}%`, top: `${point.top}%` }}
    >
      <Pressable style={styles.point}>
        <View style={[styles.pin, { backgroundColor: stateColors[state] }]} />
        <Text style={[styles.name, state === "open" && styles.nameOpen]} numberOfLines={1}>
          {late ? `🌙 ${club.name}` : club.name}
        </Text>
        {distance ? <Text style={styles.distance}>{distance}</Text> : null}
      </Pressable>
    </Link>
  );
}

function clamp(value: number): number {
  return Math.min(97, Math.max(3, value));
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.m,
    paddingBottom: spacing.xl + spacing.xl,
    gap: spacing.m,
  },
  placeholder: {
    color: colors.textDim,
    textAlign: "center",
    paddingTop: spacing.xl,
    lineHeight: 22,
  },
  plan: {
    width: "100%",
    aspectRatio: 0.78,
    backgroundColor: colors.card,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: colors.border,
  },
  point: {
    position: "absolute",
    alignItems: "center",
    width: 74,
    marginLeft: -37,
    marginTop: -6,
  },
  pin: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  name: {
    color: colors.textDim,
    fontSize: 9,
    marginTop: 2,
    textAlign: "center",
  },
  nameOpen: {
    color: colors.text,
    fontWeight: "600",
  },
  distance: {
    color: colors.textDim,
    fontSize: 8,
  },
  userDot: {
    position: "absolute",
    alignItems: "center",
    width: 60,
    marginLeft: -30,
    marginTop: -7,
  },
  userPin: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#4ecdc4",
    backgroundColor: "transparent",
  },
  userLabel: {
    color: "#4ecdc4",
    fontSize: 9,
    fontWeight: "700",
    marginTop: 1,
  },
  legend: {
    color: colors.textDim,
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
  },
  legendAccent: {
    color: colors.accent,
  },
  legendDim: {
    color: colors.textDim,
  },
  missingBox: {
    backgroundColor: colors.card,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.m,
    gap: spacing.xs,
  },
  missingTitle: {
    color: colors.textDim,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  missingText: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 19,
  },
});
