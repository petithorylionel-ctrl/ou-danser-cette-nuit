import { useRouter, Stack } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Polygon, Polyline, Text as SvgText } from "react-native-svg";

import { mapLabels, strasbourgAreas, strasbourgStreets } from "@/data/streets";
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
const ZOOM_LEVELS = [41, 62, 94, 140];
const LABEL_WIDTH = 74;
const LABEL_ROW = 15;
const MAP_FONT = "Verdana, Geneva, sans-serif" as const;
const labelOutline = (width: number) =>
  ({ stroke: colors.background, strokeWidth: width, paintOrder: "stroke" }) as object;

const shortNames: Record<string, string> = {};

export default function CarteScreen() {
  const { clubs, loading } = useClubs();
  const { coords, permission } = useUserLocation();
  const [zoomIndex, setZoomIndex] = useState(3);
  const [now, setNow] = useState(() => new Date());
  const router = useRouter();

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const pxPerKm = ZOOM_LEVELS[zoomIndex];

  const nowLabel = now
    .toLocaleDateString("fr-FR", {
      weekday: "long",
      hour: "2-digit",
      minute: "2-digit",
    })
    .replace(/^(\w)/, (match) => match.toUpperCase());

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

    const withPoints = located
      .map((club) => ({
        club,
        point: project(club.latitude as number, club.longitude as number),
      }))
      .sort((a, b) => a.point.x - b.point.x || a.point.y - b.point.y);

    const placed: { x: number; y: number }[] = [];
    const venues = withPoints.map(({ club, point }) => {
      const candidates = [
        { dy: -13 },
        { dy: 25 },
        { dy: -27 },
        { dy: 41 },
        { dy: -43 },
        { dy: 57 },
      ];
      let labelDy: number | null = null;
      for (const candidate of candidates) {
        const lx = point.x;
        const ly = point.y + candidate.dy;
        const free = !placed.some(
          (spot) =>
            Math.abs(spot.x - lx) < LABEL_WIDTH && Math.abs(spot.y - ly) < LABEL_ROW,
        );
        if (free) {
          placed.push({ x: lx, y: ly });
          labelDy = candidate.dy;
          break;
        }
      }
      return { club, point, labelDy };
    });

    return {
      width,
      height,
      userPoint,
      venues,
      areas: strasbourgAreas.map((area) => ({
        ...area,
        projected: area.points.map((point) => project(point.latitude, point.longitude)),
      })),
      labels: mapLabels.map((label) => ({
        ...label,
        point: project(label.latitude, label.longitude),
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
              {nowLabel} · couleurs en direct · faites glisser pour explorer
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
                {layout.areas.map((area, index) => (
                  <Polygon
                    key={`area-${index}`}
                    points={area.projected
                      .map((point) => `${point.x},${point.y}`)
                      .join(" ")}
                    fill="#15151f"
                    stroke="#23232f"
                    strokeWidth={1}
                  />
                ))}
                {layout.streets.map((street, index) =>
                  street.water ? (
                    <Polyline
                      key={`water-${index}`}
                      points={street.projected
                        .map((point) => `${point.x},${point.y}`)
                        .join(" ")}
                      stroke="#31415a"
                      strokeWidth={(street.width ?? 5) * (pxPerKm / 94)}
                      fill="none"
                      strokeLinecap="round"
                    />
                  ) : null,
                )}
                {layout.labels.map((label, index) => (
                  <SvgText
                    key={`label-${index}`}
                    x={label.point.x}
                    y={label.point.y}
                    fill={colors.textDim}
                    fontSize={10.5}
                    opacity={0.45}
                    textAnchor="middle"
                    fontFamily={MAP_FONT}
                  >
                    {label.text}
                  </SvgText>
                ))}
                {layout.streets.map((street, index) =>
                  !street.water ? (
                    <Polyline
                      key={`street-${index}`}
                      points={street.projected
                        .map((point) => `${point.x},${point.y}`)
                        .join(" ")}
                      stroke={street.tram ? "#9a86f5" : colors.border}
                      strokeWidth={street.tram ? 3 : 2}
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={street.tram ? "10 7" : undefined}
                    />
                  ) : null,
                )}
                {layout.streets.map((street, index) =>
                  street.name && street.projected[0] ? (
                    <SvgText
                      key={`street-label-${index}`}
                      x={street.projected[0].x + 8}
                      y={street.projected[0].y - 6}
                      fill={street.tram ? "#9a86f5" : colors.textDim}
                      fontSize={10.5}
                      opacity={0.8}
                      fontFamily={MAP_FONT}
                      {...labelOutline(2.5)}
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
                      r={7}
                      fill="transparent"
                      stroke="#4ecdc4"
                      strokeWidth={2.5}
                    />
                    <SvgText
                      x={layout.userPoint.x}
                      y={layout.userPoint.y + 22}
                      fill="#4ecdc4"
                      fontSize={11}
                      fontWeight="700"
                      textAnchor="middle"
                      fontFamily={MAP_FONT}
                    >
                      Vous
                    </SvgText>
                  </>
                ) : null}
                {layout.venues.map(({ club, point, labelDy }) => (
                  <VenueMarker
                    key={club.id}
                    club={club}
                    point={point}
                    labelDy={labelDy}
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
            <Text style={styles.legend}>
              🚋 Tram D jusqu&apos;à Kehl (arrêt près du Journal) · Tram F jusqu&apos;à
              l&apos;Elsau (Orée 85) · navette Gold Club : départ Place de l&apos;Étoile
              (voir fiche)
            </Text>
          </View>
        </>
      )}
    </View>
  );
}

function VenueMarker({
  club,
  point,
  labelDy,
  userCoords,
  now,
  onPress,
}: {
  club: Club;
  point: { x: number; y: number };
  labelDy: number | null;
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
  const baseName = shortNames[club.name] ?? club.name;
  const label = late ? `🌙 ${baseName}` : baseName;

  return (
    <>
      <Circle
        cx={point.x}
        cy={point.y}
        r={5}
        fill={stateColors[state]}
        onPress={onPress}
      />
      {labelDy !== null ? (
        <SvgText
          x={point.x}
          y={point.y + labelDy}
          fill={colors.text}
          fontSize={11}
          fontWeight={state === "open" ? "700" : "500"}
          textAnchor="middle"
          fontFamily={MAP_FONT}
          {...labelOutline(3.5)}
          onPress={onPress}
        >
          {label}
        </SvgText>
      ) : null}
      {labelDy !== null && distance ? (
        <SvgText
          x={point.x}
          y={point.y + labelDy + 13}
          fill="#b9b9c9"
          fontSize={9.5}
          textAnchor="middle"
          fontFamily={MAP_FONT}
          {...labelOutline(3)}
          onPress={onPress}
        >
          {distance}
        </SvgText>
      ) : null}
    </>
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
