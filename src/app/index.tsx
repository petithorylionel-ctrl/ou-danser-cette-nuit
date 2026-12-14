import { Link, Stack } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { ClubCard } from "@/components/ClubCard";
import { useClubs } from "@/lib/clubs";
import { distanceKm, formatDistance, useUserLocation } from "@/lib/geo";
import { colors, spacing } from "@/lib/theme";
import type { Club } from "@/types";

export default function ClubsListScreen() {
  const { clubs, loading } = useClubs();
  const { coords, permission } = useUserLocation();

  const sortedClubs: Club[] = [...clubs].sort((a, b) => {
    const distanceA = distanceTo(coords, a);
    const distanceB = distanceTo(coords, b);
    if (distanceA === null && distanceB === null) return a.name.localeCompare(b.name);
    if (distanceA === null) return 1;
    if (distanceB === null) return -1;
    return distanceA - distanceB;
  });

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Où danser cette nuit ?",
          headerRight: () => (
            <View style={styles.headerLinks}>
              <Link href="/carte" asChild>
                <Pressable hitSlop={8}>
                  <Text style={styles.headerLink}>Carte</Text>
                </Pressable>
              </Link>
              <Link href="/import" asChild>
                <Pressable hitSlop={8}>
                  <Text style={styles.headerLink}>Importer</Text>
                </Pressable>
              </Link>
            </View>
          ),
        }}
      />
      {permission === "denied" ? (
        <Text style={styles.notice}>
          Position non disponible : activez la localisation pour trier par distance.
        </Text>
      ) : null}
      {loading ? (
        <Text style={styles.placeholder}>Chargement…</Text>
      ) : sortedClubs.length === 0 ? (
        <Text style={styles.placeholder}>
          Aucune discothèque pour le moment.{"\n"}Touchez « + » pour ajouter la première.
        </Text>
      ) : (
        <FlatList
          data={sortedClubs}
          keyExtractor={(club) => club.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Link href={`/club/${item.id}`} asChild>
              <Pressable>
                <ClubCard club={item} distanceLabel={formatDistance(distanceTo(coords, item))} />
              </Pressable>
            </Link>
          )}
        />
      )}
      <Link href="/form" asChild>
        <Pressable style={styles.fab}>
          <Text style={styles.fabText}>+</Text>
        </Pressable>
      </Link>
    </View>
  );
}

function distanceTo(
  coords: { latitude: number; longitude: number } | null,
  club: Club,
): number | null {
  if (!coords || club.latitude === null || club.longitude === null) return null;
  return distanceKm(coords, { latitude: club.latitude, longitude: club.longitude });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.m,
    paddingBottom: spacing.xl + spacing.xl,
    gap: spacing.m,
  },
  notice: {
    color: colors.textDim,
    fontSize: 13,
    textAlign: "center",
    paddingHorizontal: spacing.m,
    paddingTop: spacing.m,
  },
  placeholder: {
    color: colors.textDim,
    fontSize: 15,
    textAlign: "center",
    paddingHorizontal: spacing.l,
    paddingTop: spacing.xl,
    lineHeight: 22,
  },
  fab: {
    position: "absolute",
    right: spacing.m,
    bottom: spacing.l,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  fabText: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "700",
    marginTop: -2,
  },
  headerLinks: {
    flexDirection: "row",
    gap: 16,
  },
  headerLink: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: "700",
  },
});
