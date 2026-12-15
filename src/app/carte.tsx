import { useEffect, useMemo, useRef, useState, type ComponentRef } from "react";
import { useRouter, Stack } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type GestureResponderEvent,
  type ViewStyle,
} from "react-native";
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
const ZOOM_DEFAULT = 140;
const ZOOM_MIN = 60;
const ZOOM_MAX = 240;
const LABEL_WIDTH = 74;
const LABEL_ROW = 15;
const MAP_FONT = "Verdana, Geneva, sans-serif" as const;
const labelOutline = (width: number) =>
  ({ stroke: colors.background, strokeWidth: width, paintOrder: "stroke" }) as object;

const shortNames: Record<string, string> = {};

type NativeTouch = { clientX: number; clientY: number };
type Offset = { x: number; y: number };

const touchDistance = (touches: NativeTouch[]): number =>
  Math.hypot(
    touches[0].clientX - touches[1].clientX,
    touches[0].clientY - touches[1].clientY,
  );

const touchesOf = (event: GestureResponderEvent): NativeTouch[] =>
  (event as unknown as { touches: NativeTouch[] }).touches;

export default function CarteScreen() {
  const { clubs, loading } = useClubs();
  const { coords, permission } = useUserLocation();
  const screen = useWindowDimensions();
  const mapHeight = Math.max(240, screen.height - 260);
  const [zoom, setZoom] = useState(ZOOM_DEFAULT);
  const zoomRef = useRef(ZOOM_DEFAULT);
  const [offset, setOffset] = useState<Offset | null>(null);
  const offsetRef = useRef<Offset | null>(null);
  const gesture = useRef<{ mode: "none" | "pan" | "pinch"; x: number; y: number; dist: number }>({
    mode: "none",
    x: 0,
    y: 0,
    dist: 0,
  });
  const mapRef = useRef<ComponentRef<typeof View> | null>(null);
  const originRef = useRef({ left: 0, top: 0 });
  const [now, setNow] = useState(() => new Date());
  const router = useRouter();

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const pxPerKm = zoom;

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

    const center =
      withPoints.length > 0
        ? {
            x: withPoints.reduce((sum, item) => sum + item.point.x, 0) / withPoints.length,
            y: withPoints.reduce((sum, item) => sum + item.point.y, 0) / withPoints.length,
          }
        : { x: width / 2, y: height / 2 };

    return {
      width,
      height,
      center,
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

  const clampOffset = (o: Offset): Offset => {
    if (!layout) return o;
    return {
      x: Math.min(0, Math.max(screen.width - layout.width, o.x)),
      y: Math.min(0, Math.max(mapHeight - layout.height, o.y)),
    };
  };

  const initialOffset: Offset = layout
    ? clampOffset({
        x: screen.width / 2 - layout.center.x,
        y: mapHeight / 2 - layout.center.y,
      })
    : { x: 0, y: 0 };
  const viewOffset = offset ?? initialOffset;

  const updateOffset = (o: Offset) => {
    const clamped = clampOffset(o);
    offsetRef.current = clamped;
    setOffset(clamped);
  };

  const applyZoom = (nextRaw: number, anchor: Offset | null) => {
    const next = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, nextRaw));
    const current = zoomRef.current;
    const base = offsetRef.current ?? initialOffset;
    const a = anchor ?? { x: screen.width / 2, y: mapHeight / 2 };
    if (!layout) {
      zoomRef.current = next;
      setZoom(next);
      return;
    }
    updateOffset({
      x: a.x - ((a.x - base.x) * next) / current,
      y: a.y - ((a.y - base.y) * next) / current,
    });
    zoomRef.current = next;
    setZoom(next);
  };

  const captureOrigin = () => {
    const node = mapRef.current as unknown as {
      getBoundingClientRect?: () => { left: number; top: number };
    } | null;
    const rect = node?.getBoundingClientRect?.();
    if (rect) originRef.current = { left: rect.left, top: rect.top };
  };

  const handleTouchStart = (event: GestureResponderEvent) => {
    const touches = touchesOf(event);
    if (touches.length === 0) return;
    captureOrigin();
    if (offsetRef.current === null) updateOffset(initialOffset);
    if (touches.length >= 2) {
      gesture.current = { mode: "pinch", x: 0, y: 0, dist: touchDistance(touches) };
    } else {
      gesture.current = { mode: "pan", x: touches[0].clientX, y: touches[0].clientY, dist: 0 };
    }
  };

  const handleTouchMove = (event: GestureResponderEvent) => {
    const touches = touchesOf(event);
    const g = gesture.current;
    if (touches.length >= 2) {
      const dist = touchDistance(touches);
      if (g.mode === "pinch" && g.dist > 0 && dist > 0) {
        applyZoom((zoomRef.current * dist) / g.dist, {
          x: (touches[0].clientX + touches[1].clientX) / 2 - originRef.current.left,
          y: (touches[0].clientY + touches[1].clientY) / 2 - originRef.current.top,
        });
      }
      g.dist = dist;
    } else if (touches.length === 1 && g.mode === "pan") {
      const dx = touches[0].clientX - g.x;
      const dy = touches[0].clientY - g.y;
      g.x = touches[0].clientX;
      g.y = touches[0].clientY;
      const base = offsetRef.current ?? initialOffset;
      updateOffset({ x: base.x + dx, y: base.y + dy });
    }
  };

  const handleTouchEnd = (event: GestureResponderEvent) => {
    const touches = touchesOf(event);
    if (touches.length === 0) {
      gesture.current = { mode: "none", x: 0, y: 0, dist: 0 };
    } else if (touches.length === 1) {
      gesture.current = { mode: "pan", x: touches[0].clientX, y: touches[0].clientY, dist: 0 };
    }
  };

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
              {nowLabel} · glissez pour déplacer · pincez pour zoomer
            </Text>
            <View style={styles.zoomRow}>
              <Pressable
                style={[styles.zoomButton, zoom <= ZOOM_MIN && styles.zoomDisabled]}
                onPress={() => applyZoom(zoomRef.current / 1.35, null)}
              >
                <Text style={styles.zoomText}>−</Text>
              </Pressable>
              <Pressable
                style={[styles.zoomButton, zoom >= ZOOM_MAX && styles.zoomDisabled]}
                onPress={() => applyZoom(zoomRef.current * 1.35, null)}
              >
                <Text style={styles.zoomText}>+</Text>
              </Pressable>
            </View>
          </View>

          <View
            ref={mapRef}
            style={[styles.mapArea, mapGestureStyle]}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <Svg
              width={layout.width}
              height={layout.height}
              style={[
                styles.svg,
                {
                  transform: [{ translateX: viewOffset.x }, { translateY: viewOffset.y }],
                },
              ]}
            >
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
          </View>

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
      <Circle cx={point.x} cy={point.y} r={14} fill="transparent" onPress={onPress} />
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
          fontWeight="500"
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

const mapGestureStyle = { touchAction: "none" } as unknown as ViewStyle;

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
  },
  toolbarText: {
    color: colors.textDim,
    fontSize: 11.5,
    flex: 1,
    lineHeight: 15,
  },
  zoomRow: {
    flexDirection: "row",
    gap: spacing.s,
  },
  zoomButton: {
    width: 40,
    height: 40,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  zoomDisabled: {
    opacity: 0.35,
  },
  zoomText: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 26,
  },
  mapArea: {
    flex: 1,
    overflow: "hidden",
  },
  svg: {
    backgroundColor: colors.background,
  },
  footer: {
    paddingHorizontal: spacing.m,
    paddingTop: spacing.s,
    paddingBottom: spacing.m,
    gap: 4,
  },
  legend: {
    color: colors.textDim,
    fontSize: 12,
    lineHeight: 17,
  },
});
