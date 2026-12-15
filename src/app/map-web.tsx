import L from "leaflet";
import { useEffect, useState, type CSSProperties } from "react";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { formatDistance, distanceKm, mapsUrl, type Coords } from "@/lib/geo";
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
const LABEL_ZOOM = 15;

const popupRow: CSSProperties = { margin: "1px 0" };
const popupLabel: CSSProperties = { color: "#8a8a99" };

function FitBounds({ clubs, userCoords, now }: { clubs: Club[]; userCoords: Coords | null; now: Date }) {
  const map = useMap();
  useEffect(() => {
    const points = clubs
      .filter((club) => club.latitude !== null && club.longitude !== null)
      .map((club) => [club.latitude as number, club.longitude as number] as [number, number]);
    if (userCoords) points.push([userCoords.latitude, userCoords.longitude]);
    if (points.length === 0) return;
    const bounds = points.reduce(
      (acc, point) => acc.extend(point),
      L.latLngBounds(points[0], points[0]),
    );
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
  }, [clubs, map, userCoords, now]);
  return null;
}

function ZoomWatcher({ onZoom }: { onZoom: (zoom: number) => void }) {
  const map = useMapEvents({
    zoomend: () => onZoom(map.getZoom()),
  });
  useEffect(() => {
    onZoom(map.getZoom());
  }, [map, onZoom]);
  return null;
}

function priceLine(entryPrice: number | null, beerPrice: number | null): string | null {
  const parts: string[] = [];
  if (entryPrice !== null) parts.push(`entrée ${entryPrice} €`);
  if (beerPrice !== null) parts.push(`pinte ${beerPrice} €`);
  return parts.length > 0 ? parts.join(" · ") : null;
}

function VenueMarker({ club, userCoords, showLabel, now, onOpen }: {
  club: Club;
  userCoords: Coords | null;
  showLabel: boolean;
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
      {showLabel ? (
        <Tooltip direction="top" offset={[0, -8]} opacity={1}>
          {baseName}
          {distance ? ` · ${distance}` : ""}
        </Tooltip>
      ) : (
        <Tooltip direction="top" offset={[0, -8]}>
          {baseName}
        </Tooltip>
      )}
      <Popup>
        <div style={{ minWidth: 190, fontFamily: "Verdana, Geneva, sans-serif" }}>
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
          <div style={{ marginTop: 4, display: "flex", gap: 12 }}>
            <a
              href={`/club/${club.id}`}
              onClick={(event) => {
                event.preventDefault();
                onOpen(club.id);
              }}
            >
              Voir la fiche
            </a>
            <a href={mapsUrl(club)} target="_blank" rel="noreferrer">
              Itinéraire
            </a>
          </div>
        </div>
      </Popup>
    </CircleMarker>
  );
}

export default function RealMap({ clubs, userCoords, now, onOpenClub }: {
  clubs: Club[];
  userCoords: Coords | null;
  now: Date;
  onOpenClub: (id: string) => void;
}) {
  const [zoom, setZoom] = useState(13);
  const located = clubs.filter((club) => club.latitude !== null && club.longitude !== null);

  return (
    <MapContainer
      center={STRASBOURG_CENTER}
      zoom={13}
      zoomControl={true}
      style={{ height: "100%", width: "100%", background: "#14141e" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <ZoomWatcher onZoom={setZoom} />
      <FitBounds clubs={located} userCoords={userCoords} now={now} />
      {located.map((club) => (
        <VenueMarker
          key={club.id}
          club={club}
          userCoords={userCoords}
          showLabel={zoom >= LABEL_ZOOM}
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
