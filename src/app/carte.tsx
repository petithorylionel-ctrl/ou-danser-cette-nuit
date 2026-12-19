import { useEffect, useState, useSyncExternalStore, type ComponentType } from "react";
import { useRouter, Stack, Link } from "expo-router";
import { Platform, StyleSheet, Text, View } from "react-native";

import { useClubs } from "@/lib/clubs";
import { useUserLocation } from "@/lib/geo";
import { type OpenState } from "@/lib/opening";
import { colors, spacing } from "@/lib/theme";
import type { Club } from "@/types";

type RealMapProps = {
  clubs: Club[];
  userCoords: { latitude: number; longitude: number } | null;
  now: Date;
  onOpenClub: (id: string) => void;
};

const RealMap: ComponentType<RealMapProps> | null =
  Platform.OS === "web" && typeof window !== "undefined"
    ? // eslint-disable-next-line @typescript-eslint/no-require-imports
      (require("@/components/map-web").default as ComponentType<RealMapProps>)
    : null;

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
  const router = useRouter();
  // Faux pendant le rendu serveur, vrai dès que le navigateur exécute l'app :
  // évite de charger Leaflet pendant la pré-génération statique.
  const mapMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const missing = clubs.filter((club) => club.latitude === null || club.longitude === null);

  const nowLabel = now
    .toLocaleDateString("fr-FR", {
      weekday: "long",
      hour: "2-digit",
      minute: "2-digit",
    })
    .replace(/^(\w)/, (match) => match.toUpperCase());

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Carte des lieux" }} />
      {loading ? (
        <Text style={styles.placeholder}>Chargement…</Text>
      ) : !RealMap || !mapMounted || clubs.length === 0 ? (
        <Text style={styles.placeholder}>
          Aucun lieu pour l&apos;instant.{"\n"}
          Rechargez les lots depuis l&apos;écran Importer.
        </Text>
      ) : (
        <>
          <View style={styles.toolbar}>
            <Link href="/" asChild>
              <Text style={styles.backBtn}>← Retour</Text>
            </Link>
            <Text style={styles.toolbarText}>
              {nowLabel} · Kehl : glissez vers l&apos;est · touchez un point pour la fiche
            </Text>
          </View>
          <View style={styles.mapArea}>
            <RealMap clubs={clubs} userCoords={coords} now={now} onOpenClub={(id) => router.push({ pathname: "/club/[id]", params: { id } })} />
          </View>
          <View style={styles.footer}>
            <Text style={styles.legend}>
              <Text style={{ color: stateColors.open }}>●</Text> ouvert ·{" "}
              <Text style={{ color: stateColors.closing }}>●</Text> dernière entrée ·{" "}
              <Text style={{ color: stateColors.closed }}>●</Text> fermé ·{" "}
              <Text style={{ color: stateColors.unknown }}>●</Text> inconnu ·{" "}
              <Text style={{ color: "#4ecdc4" }}>●</Text> vous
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
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
  },
  toolbarText: {
    color: colors.textDim,
    fontSize: 11.5,
    flex: 1,
    lineHeight: 15,
  },
  backBtn: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "600",
    backgroundColor: colors.card,
    borderRadius: 14,
    overflow: "hidden",
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: spacing.s,
  },
  mapArea: {
    flex: 1,
    overflow: "hidden",
  },
  footer: {
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
    gap: 2,
  },
  legend: {
    color: colors.textDim,
    fontSize: 11,
    lineHeight: 15,
  },
});
