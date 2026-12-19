import L from "leaflet";
import { useEffect, type CSSProperties } from "react";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { formatDistance, distanceKm, type Coords } from "@/lib/geo";
import { latestClosing } from "@/lib/hours";
import { openState, type OpenState } from "@/lib/opening";
import type { Club } from "@/types";

const stateColors: Record<OpenState, string> = {
  open: "#3fbf6f",
  closing: "#f5a623",
  closed: "#e94560",
  unknown: "#9a9aa8",
};

const STRASBOURG_CENTER: [number, number] = [48.5837, 7.748];
const ESRI_ATTR = '&copy; <a href="https://www.esri.com/">Esri</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const ESRI_DARK_BASE = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}";
const ESRI_DARK_LABELS = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}";

const popupRow: CSSProperties = { margin: "1px 0" };
const popupLabel: CSSProperties = { color: "#8a8a99" };

function FitBounds({ clubs, userCoords, now }: { clubs: Club[]; userCoords: Coords | null; now: Date }) {
  const map = useMap();
  useEffect(() => {
    const located = clubs.filter(
      (club) => club.latitude !== null && club.longitude !== null,
    );
    const central = located.filter((club) => (club.longitude as number) < 7.79);
    const visible = central.length > 0 ? central : located;
    const points = visible.map(
      (club) => [club.latitude as number, club.longitude as number] as [number, number],
    );
    if (
      userCoords &&
      userCoords.longitude < 7.79 &&
      visible.some((club) => (club.longitude as number) >= 7.79)
    ) {
      points.push([userCoords.latitude, userCoords.longitude]);
    } else if (userCoords && central.length === 0) {
      points.push([userCoords.latitude, userCoords.longitude]);
    }
    if (points.length === 0) return;
    const bounds = points.reduce(
      (acc, point) => acc.extend(point),
      L.latLngBounds(points[0], points[0]),
    );
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
  }, [clubs, map, userCoords, now]);
  return null;
}

function priceLine(entryPrice: number | null, beerPrice: number | null): string | null {
  const parts: string[] = [];
  if (entryPrice !== null) parts.push(`entrée ${entryPrice} €`);
  if (beerPrice !== null) parts.push(`pinte ${beerPrice} €`);
  return parts.length > 0 ? parts.join(" · ") : null;
}

function VenueMarker({ club, userCoords, now, onOpen }: {
  club: Club;
  userCoords: Coords | null;
  now: Date;
  onOpen: (id: string) => void;
}) {
  if (club.latitude === null || club.longitude === null) return null;
  const state = openState(club.openingHours, now);
  const late = latestClosing(club.openingHours) !== null;
  const distance =
    userCoords
      ? formatDistance(distanceKm(userCoords, { latitude: club.latitude, longitude: club.longitude }))
      : null;
  const prices = priceLine(club.entryPrice, club.beerPrice);
  const baseName = late ? `🌙 ${club.name}` : club.name;

  return (
    <>
      {/* Point visible */}
      <CircleMarker
        center={[club.latitude, club.longitude]}
        radius={7}
        pathOptions={{
          color: "#14141e",
          weight: 2,
          fillColor: stateColors[state],
          fillOpacity: 1,
        }}
      >
        <Tooltip direction="right" offset={[10, 0]} opacity={1} permanent>
          <span
            style={{ pointerEvents: "auto", cursor: "pointer" }}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onOpen(club.id);
            }}
          >
            {baseName}
          </span>
        </Tooltip>
      </CircleMarker>
      {/* Zone de touche invisible, large pour le doigt (36 px de large) */}
      <CircleMarker
        center={[club.latitude, club.longitude]}
        radius={18}
        pathOptions={{ weight: 0, opacity: 0, fillOpacity: 0 }}
      >
        <Popup>
          <div style={{ minWidth: 200, fontFamily: "Verdana, Geneva, sans-serif" }}>
            <div style={{ fontWeight: 700, marginBottom: 2 }}>
              {baseName}{" "}
              <span style={{ color: stateColors[state] }}>●</span>
            </div>
            <div style={popupRow}>{club.address}</div>
            <div style={popupRow}>{club.openingHours}</div>
            {prices ? <div style={popupRow}>{prices}</div> : null}
            {distance ? (
              <div style={popupRow}>
                <span style={popupLabel}>distance : </span>
                {distance}
              </div>
            ) : null}
            <a
              href={`/club/${club.id}`}
              style={{
                display: "block",
                textAlign: "center",
                marginTop: 8,
                padding: "9px 12px",
                borderRadius: 8,
                background: "#14141e",
                color: "#f2f2f7",
                fontWeight: 700,
                textDecoration: "none",
              }}
              onClick={(event) => {
                event.preventDefault();
                onOpen(club.id);
              }}
            >
              Voir la fiche
            </a>
          </div>
        </Popup>
      </CircleMarker>
    </>
  );
}

export default function RealMap({ clubs, userCoords, now, onOpenClub }: {
  clubs: Club[];
  userCoords: Coords | null;
  now: Date;
  onOpenClub: (id: string) => void;
}) {
  const located = clubs.filter((club) => club.latitude !== null && club.longitude !== null);

  return (
    <MapContainer
      center={STRASBOURG_CENTER}
      zoom={13}
      zoomControl={false}
      style={{ height: "100%", width: "100%", background: "#14141e" }}
    >
      <TileLayer attribution={ESRI_ATTR} url={ESRI_DARK_BASE} maxZoom={16} />
      <TileLayer attribution="" url={ESRI_DARK_LABELS} maxZoom={16} opacity={0.9} />
      <FitBounds clubs={located} userCoords={userCoords} now={now} />
      {located.map((club) => (
        <VenueMarker
          key={club.id}
          club={club}
          userCoords={userCoords}
          now={now}
          onOpen={onOpenClub}
        />
      ))}
      {userCoords ? (
        <CircleMarker
          center={[userCoords.latitude, userCoords.longitude]}
          radius={8}
          pathOptions={{ color: "#ffffff", weight: 2, fillColor: "#4ecdc4", fillOpacity: 1 }}
        >
          <Tooltip direction="top" offset={[0, -8]}>Vous</Tooltip>
        </CircleMarker>
      ) : null}
    </MapContainer>
  );
}
