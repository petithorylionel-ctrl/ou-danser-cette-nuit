import { useRouter, Stack } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Svg, { Circle, Polyline, Text as SvgText } from "react-native-svg";

import { strasbourgStreets } from "@/data/streets";
import { useClubs } from "@/lib/clubs";
import { distanceKm, formatDistance, useUserLocation } from "@/lib/geo";
import { latestClosing } from "@/lib/hours";
import { openState, type OpenState } from "@/lib/opening";
import { colors, radius, spacing } from "@/lib/theme";
import type { Club } from "@/types";

const stateColors: Record<OpenState, string> = {
  open: "#3fbf6f",
  closing: "#f5a623",
  closed: colors.accent,
  unknown: colors.textDim,
};

const PAD_PX = 90;
const KM_PER_DEG_LAT = 111;
const ZOOM_LEVELS = [34, 52, 78, 115];

export default function CarteScreen() {
  const { clubs, loading } = useClubs();
  const { coords, permission } = useUserLocation();
  const [zoomIndex, setZoomIndex] = useState(1);
  const [now, setNow] = useState(() => new Date());
  const router = useRouter();

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const pxPerKm = ZOOM_LEVELS[zoomIndex];

  const layout = useMemo(() => {
    const located = clubs.filter(
      (club) => club.latitude !== null && club.longitude !== null,
    );
    if (located.length === 0) return null;

    const allLats: number[] = [];
    const allLons: number[] = [];
    for (const club of located) {
      allLats.push(club.latitude as number);
      allLons.push(club.longitude as number);
    }
    for (const street of strasbourgStreets) {
      for (const point of street.points) {
        allLats.push(point.latitude);
        allLons.push(point.longitude);
      }
    }

    const minLat = Math.min(...allLats);
    const maxLat = Math.max(...allLats);
    const minLon = Math.min(...allLons);
    const maxLon = Math.max(...allLons);
    const cosLat = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180));

    const project = (latitude: number, longitude: number) => ({
      x: PAD_PX + (longitude - minLon) * KM_PER_DEG_LAT * cosLat * pxPerKm,
      y: PAD_PX + (maxLat - latitude) * KM_PER_DEG_LAT * pxPerKm,
    });

    const width = 2 * PAD_PX + (maxLon - minLon) * KM_PER_DEG_LAT * cosLat * pxPerKm;
    const height = 2 * PAD_PX + (maxLat - minLat) * KM_PER_DEG_LAT * pxPerKm;

    const userPoint =
      coords &&
      coords.latitude >= minLat - 0.02 &&
      coords.latitude <= maxLat + 0.02 &&
      coords.longitude >= minLon - 0.03 &&
      coords.longitude <= maxLon + 0.03
        ? project(coords.latitude, coords.longitude)
        : null;

    return {
      width,
      height,
      userPoint,
      venues: located.map((club) => ({
        club,
        point: project(club.latitude as number, club.longitude as number),
      })),
      streets: strasbourgStreets.map((street) => ({
        ...street,
        projected: street.points.map((point) => project(point.latitude, point.longitude)),
      })),
    };
  }, [clubs, coords, pxPerKm]);

  const missing = clubs.filter(
    (club) => club.latitude === null || club.longitude === null,
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Carte des lieux" }} />
      {loading ? (
        <Text style={styles.placeholder}>Chargement…</Text>
      ) : !layout || layout.venues.length === 0 ? (
        <Text style={styles.placeholder}>
          Aucun lieu positionné pour l&apos;instant.{"\n"}
          Rechargez les lots depuis l&apos;écran Importer.
        </Text>
      ) : (
        <>
          <View style={styles.toolbar}>
            <Text style={styles.toolbarText}>
              Faites glisser pour explorer · Kehl à droite
            </Text>
            <View style={styles.zoomRow}>
              <Pressable
                style={[styles.zoomButton, zoomIndex === 0 && styles.zoomDisabled]}
                onPress={() => setZoomIndex((index) => Math.max(0, index - 1))}
              >
                <Text style={styles.zoomText}>−</Text>
              </Pressable>
              <Pressable
                style={[
                  styles.zoomButton,
                  zoomIndex === ZOOM_LEVELS.length - 1 && styles.zoomDisabled,
                ]}
                onPress={() =>
                  setZoomIndex((index) => Math.min(ZOOM_LEVELS.length - 1, index + 1))
                }
              >
                <Text style={styles.zoomText}>+</Text>
              </Pressable>
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Svg width={layout.width} height={layout.height} style={styles.svg}>
                {layout.streets.map((street, index) => (
                  <Polyline
                    key={`street-${index}`}
                    points={street.projected
                      .map((point) => `${point.x},${point.y}`)
                      .join(" ")}
                    stroke={street.water ? "#3a4a5e" : colors.border}
                    strokeWidth={street.water ? 6 : 3}
                    fill="none"
                    strokeLinecap="round"
                  />
                ))}
                {layout.streets.map((street, index) =>
                  street.name && street.projected[0] ? (
                    <SvgText
                      key={`street-label-${index}`}
                      x={street.projected[0].x + 8}
                      y={street.projected[0].y - 8}
                      fill={colors.textDim}
                      fontSize={13}
                      opacity={0.85}
                    >
                      {street.name}
                    </SvgText>
                  ) : null,
                )}
                {layout.userPoint ? (
                  <>
                    <Circle
                      cx={layout.userPoint.x}
                      cy={layout.userPoint.y}
                      r={9}
                      fill="transparent"
                      stroke="#4ecdc4"
                      strokeWidth={3}
                    />
                    <SvgText
                      x={layout.userPoint.x}
                      y={layout.userPoint.y + 26}
                      fill="#4ecdc4"
                      fontSize={13}
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      Vous
                    </SvgText>
                  </>
                ) : null}
                {layout.venues.map(({ club, point }) => (
                  <VenueMarker
                    key={club.id}
                    club={club}
                    point={point}
                    userCoords={coords}
                    now={now}
                    onPress={() =>
                      router.push({ pathname: "/club/[id]", params: { id: club.id } })
                    }
                  />
                ))}
              </Svg>
            </ScrollView>
          </ScrollView>

          <View style={styles.footer}>
            <Text style={styles.legend}>
              <Text style={{ color: stateColors.open }}>●</Text> ouvert ·{" "}
              <Text style={{ color: stateColors.closing }}>●</Text> dernière entrée ·{" "}
              <Text style={{ color: stateColors.closed }}>●</Text> fermé ·{" "}
              <Text style={{ color: stateColors.unknown }}>●</Text> inconnu · ○ vous
            </Text>
            {permission === "denied" ? (
              <Text style={styles.legend}>
                Position non disponible : activez la localisation.
              </Text>
            ) : null}
            {missing.length > 0 ? (
              <Text style={styles.legend}>
                Non positionnés : {missing.map((club) => club.name).join(" · ")}
              </Text>
            ) : null}
          </View>
        </>
      )}
    </View>
  );
}

function VenueMarker({
  club,
  point,
  userCoords,
  now,
  onPress,
}: {
  club: Club;
  point: { x: number; y: number };
  userCoords: { latitude: number; longitude: number } | null;
  now: Date;
  onPress: () => void;
}) {
  const late = latestClosing(club.openingHours) !== null;
  const state = openState(club.openingHours, now);
  const distance =
    userCoords && club.latitude !== null && club.longitude !== null
      ? formatDistance(
          distanceKm(userCoords, { latitude: club.latitude, longitude: club.longitude }),
        )
      : null;
  const label = late ? `🌙 ${club.name}` : club.name;

  return (
    <Pressable onPress={onPress} hitSlop={6}>
      <Circle
        cx={point.x}
        cy={point.y}
        r={state === "closed" ? 6 : 8}
        fill={stateColors[state]}
        stroke={state === "open" ? "#ffffff" : "transparent"}
        strokeWidth={1.5}
      />
      <SvgText
        x={point.x}
        y={point.y - 14}
        fill={state === "open" ? colors.text : colors.textDim}
        fontSize={15}
        fontWeight={state === "open" ? "700" : "500"}
        textAnchor="middle"
      >
        {label}
      </SvgText>
      {distance ? (
        <SvgText
          x={point.x}
          y={point.y + 26}
          fill={colors.textDim}
          fontSize={13}
          textAnchor="middle"
        >
          {distance}
        </SvgText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  placeholder: {
    color: colors.textDim,
    textAlign: "center",
    paddingTop: spacing.xl,
    lineHeight: 22,
  },
  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
    gap: spacing.m,
  },
  toolbarText: {
    color: colors.textDim,
    fontSize: 12,
    flexShrink: 1,
  },
  zoomRow: {
    flexDirection: "row",
    gap: spacing.s,
  },
  zoomButton: {
    width: 40,
    height: 40,
    borderRadius: radius.s,
    borderWidth: 1,
    borderColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.card,
  },
  zoomDisabled: {
    borderColor: colors.border,
    opacity: 0.4,
  },
  zoomText: {
    color: colors.accent,
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 26,
  },
  svg: {
    backgroundColor: colors.card,
  },
  footer: {
    padding: spacing.m,
    gap: spacing.xs,
  },
  legend: {
    color: colors.textDim,
    fontSize: 12,
    lineHeight: 18,
  },
});
