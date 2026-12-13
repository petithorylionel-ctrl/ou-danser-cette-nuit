import { StyleSheet, Text, View } from "react-native";

import { latestClosing } from "@/lib/hours";
import { colors, radius, spacing } from "@/lib/theme";
import type { Club } from "@/types";

type Props = {
  club: Club;
  distanceLabel: string;
};

export function ClubCard({ club, distanceLabel }: Props) {
  const lateClosing = latestClosing(club.openingHours);
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.name} numberOfLines={1}>
          {club.name}
        </Text>
        <Text style={styles.distance}>{distanceLabel}</Text>
      </View>
      {club.address ? (
        <Text style={styles.address} numberOfLines={1}>
          {club.address}
        </Text>
      ) : null}
      <View style={styles.chipRow}>
        {lateClosing ? <Chip label={`🌙 Ferme à ${lateClosing.label}`} late /> : null}
        <Chip label={priceLabel(club.entryPrice, "entrée")} />
        <Chip label={priceLabel(club.beerPrice, "bière")} />
        {club.restrictions.slice(0, 2).map((restriction) => (
          <Chip key={restriction} label={restriction} />
        ))}
        {club.restrictions.length > 2 ? (
          <Chip label={`+${club.restrictions.length - 2}`} />
        ) : null}
      </View>
    </View>
  );
}

function Chip({ label, late = false }: { label: string; late?: boolean }) {
  return (
    <View style={[styles.chip, late && styles.chipLate]}>
      <Text style={[styles.chipText, late && styles.chipTextLate]}>{label}</Text>
    </View>
  );
}

function priceLabel(price: number | null, label: string): string {
  if (price === null) return `${label} : —`;
  return `${label} : ${price.toFixed(2).replace(".", ",")} €`;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.m,
    gap: spacing.s,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: spacing.s,
  },
  name: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
    flexShrink: 1,
  },
  distance: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "600",
  },
  address: {
    color: colors.textDim,
    fontSize: 13,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.s,
  },
  chip: {
    backgroundColor: colors.chip,
    borderRadius: radius.s,
    paddingHorizontal: spacing.s,
    paddingVertical: 4,
  },
  chipText: {
    color: colors.text,
    fontSize: 12,
  },
  chipLate: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.accent,
  },
  chipTextLate: {
    color: colors.accent,
    fontWeight: "700",
  },
});
