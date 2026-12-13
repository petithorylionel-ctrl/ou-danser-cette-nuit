import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { ClubMap } from "@/components/ClubMap";
import { confirmAction } from "@/lib/confirm";
import { useClubs } from "@/lib/clubs";
import { distanceKm, formatDistance, mapsUrl, useUserLocation } from "@/lib/geo";
import { latestClosing } from "@/lib/hours";
import { colors, radius, spacing } from "@/lib/theme";

export default function ClubDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { clubs, deleteClub } = useClubs();
  const { coords } = useUserLocation();
  const router = useRouter();

  const club = clubs.find((existing) => existing.id === id);

  if (!club) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: "Introuvable" }} />
        <Text style={styles.placeholder}>Cette discothèque n’existe plus.</Text>
      </View>
    );
  }

  const lateClosing = latestClosing(club.openingHours);
  const distance =
    coords && club.latitude !== null && club.longitude !== null
      ? formatDistance(
          distanceKm(coords, { latitude: club.latitude, longitude: club.longitude }),
        )
      : null;

  const handleDelete = () => {
    confirmAction(
      "Supprimer",
      `Supprimer « ${club.name} » ?`,
      "Supprimer",
      () => void deleteClub(club.id).then(() => router.back()),
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: club.name }} />
      <Text style={styles.title}>{club.name}</Text>
      {distance ? <Text style={styles.distance}>{distance}</Text> : null}

      {club.latitude !== null && club.longitude !== null ? (
        <ClubMap latitude={club.latitude} longitude={club.longitude} name={club.name} />
      ) : null}

      <Section title="Adresse">
        <Text style={styles.value}>{club.address || "Non renseignée"}</Text>
        <ActionLink
          label="Itinéraire"
          onPress={() => void Linking.openURL(mapsUrl(club))}
        />
      </Section>

      <Section title="Horaires">
        {lateClosing ? <Text style={styles.lateBadge}>🌙 Ferme à {lateClosing.label} — un des derniers lieux de la nuit</Text> : null}
        <Text style={styles.value}>{club.openingHours || "Non renseignés"}</Text>
      </Section>

      <Section title="Prix">
        <Text style={styles.value}>
          Entrée : {formatPrice(club.entryPrice)}{"\n"}Bière : {formatPrice(club.beerPrice)}
        </Text>
      </Section>

      <Section title="Restrictions">
        {club.restrictions.length === 0 ? (
          <Text style={styles.value}>Aucune renseignée</Text>
        ) : (
          club.restrictions.map((restriction) => (
            <Text key={restriction} style={styles.bullet}>
              • {restriction}
            </Text>
          ))
        )}
      </Section>

      {club.notes ? (
        <Section title="Notes">
          <Text style={styles.value}>{club.notes}</Text>
        </Section>
      ) : null}

      {club.events ? (
        <Section title="Soirées / programme">
          <Text style={styles.value}>{club.events}</Text>
        </Section>
      ) : null}

      <View style={styles.actions}>
        <Pressable
          style={[styles.button, styles.primaryButton]}
          onPress={() => router.push({ pathname: "/form", params: { id: club.id } })}
        >
          <Text style={styles.primaryButtonText}>Modifier</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.dangerButton]} onPress={handleDelete}>
          <Text style={styles.dangerButtonText}>Supprimer</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function ActionLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={8}>
      <Text style={styles.actionLink}>{label}</Text>
    </Pressable>
  );
}

function formatPrice(price: number | null): string {
  if (price === null) return "—";
  return `${price.toFixed(2).replace(".", ",")} €`;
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
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "800",
  },
  distance: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: "600",
    marginTop: -spacing.s,
  },
  section: {
    backgroundColor: colors.card,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.m,
    gap: spacing.s,
  },
  sectionTitle: {
    color: colors.textDim,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  value: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  bullet: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  lateBadge: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: "700",
  },
  actionLink: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    gap: spacing.m,
  },
  button: {
    flex: 1,
    borderRadius: radius.m,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButton: {
    backgroundColor: colors.accent,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
  dangerButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.border,
  },
  dangerButtonText: {
    color: colors.textDim,
    fontWeight: "600",
    fontSize: 15,
  },
});
