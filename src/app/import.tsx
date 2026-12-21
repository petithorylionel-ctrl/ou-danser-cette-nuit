import { useRouter, Stack } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";

import { parseCsv } from "@/lib/csv";
import { confirmAction } from "@/lib/confirm";
import { useClubs } from "@/lib/clubs";
import {
  strasbourgSeed,
  strasbourgSeedV2,
  strasbourgSeedV3,
  strasbourgSeedV4,
  strasbourgSeedV5,
  strasbourgSeedV6,
  strasbourgSeedV7,
  strasbourgSeedV8,
  strasbourgSeedV9,
  strasbourgSeedV10,
  strasbourgSeedV11,
  strasbourgSeedV12,
  strasbourgSeedV13,
  type SeedClub,
} from "@/data/strasbourg";
import { colors, radius, spacing } from "@/lib/theme";

const SEED_LOTS: { label: string; seed: SeedClub[] }[] = [
  { label: "Strasbourg v1", seed: strasbourgSeed },
  { label: "Strasbourg v2", seed: strasbourgSeedV2 },
  { label: "Strasbourg v3", seed: strasbourgSeedV3 },
  { label: "Strasbourg v4", seed: strasbourgSeedV4 },
  { label: "Strasbourg v5", seed: strasbourgSeedV5 },
  { label: "Strasbourg v6", seed: strasbourgSeedV6 },
  { label: "Strasbourg v7", seed: strasbourgSeedV7 },
  { label: "Strasbourg v8", seed: strasbourgSeedV8 },
  { label: "Strasbourg v9", seed: strasbourgSeedV9 },
  { label: "Strasbourg v10", seed: strasbourgSeedV10 },
  { label: "Strasbourg v11", seed: strasbourgSeedV11 },
  { label: "Strasbourg v12", seed: strasbourgSeedV12 },
  { label: "Strasbourg v13", seed: strasbourgSeedV13 },
];

const EXAMPLE = `nom;adresse;latitude;longitude;horaires;prix_entree;prix_biere;restrictions;telephone;site_web;notes
Le Barberousse;6 rue du Faisan, 67000 Strasbourg;48.5821;7.7488;Mar-Mer 21h-2h · Jeu-Sam 21h-4h;;;;;Bar à rhum thème pirate`;

export default function ImportScreen() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { addClub, clearClubs, clubs } = useClubs();
  const router = useRouter();

  const handleImport = async () => {
    const rows = parseCsv(text);
    const valid = rows.filter((row): row is Extract<ParsedRow, { data: unknown }> => "data" in row);
    const errors = rows.filter((row) => "error" in row);

    if (valid.length === 0) {
      setResult(
        "Aucune ligne valide trouvée. Vérifie le format : une discothèque par ligne, champs séparés par des points-virgules.",
      );
      return;
    }

    setBusy(true);
    for (const row of valid) {
      await addClub(row.data);
    }
    setBusy(false);
    setText("");
    setResult(
      `${valid.length} discothèque(s) ajoutée(s)` +
        (errors.length > 0
          ? ` · ${errors.length} ligne(s) ignorée(s) : ${errors.map((error) => error.error).join(" · ")}`
          : ""),
    );
  };

  const handleSeed = (seed: SeedClub[], label: string) => {
    const run = async () => {
      const normalize = (value: string) => value.trim().toLocaleLowerCase();
      const existing = new Set(clubs.map((club) => normalize(club.name)));
      const fresh = seed.filter((club) => !existing.has(normalize(club.name)));

      if (fresh.length === 0) {
        setResult(
          "Tous les lieux de ce lot sont déjà dans ta liste : rien n'a été ajouté.",
        );
        return;
      }

      setBusy(true);
      for (const club of fresh) {
        await addClub(club);
      }
      setBusy(false);
      setText("");
      const skipped = seed.length - fresh.length;
      setResult(
        `${fresh.length} discothèque(s) du lot « ${label} » ajoutée(s)` +
          (skipped > 0 ? ` · ${skipped} déjà présente(s), ignorée(s)` : ""),
      );
    };
    void run();
  };

  const handleClear = () => {
    confirmAction(
      "Tout effacer",
      `Supprimer les ${clubs.length} lieux de la liste ? Cette action est définitive.`,
      "Tout supprimer",
      () => void clearClubs().then(() => setResult("Liste vidée.")),
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Stack.Screen options={{ title: "Importer des discothèques" }} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.help}>
          Colle ci-dessous ton tableau : une discothèque par ligne, les champs
          séparés par des points-virgules, dans cet ordre :
        </Text>
        <Text style={styles.format}>
          nom ; adresse ; latitude ; longitude ; horaires ; prix entrée ; prix
          bière ; restrictions ; téléphone ; site web ; notes
        </Text>
        <Text style={styles.exampleLabel}>Exemple :</Text>
        <Text style={styles.example}>{EXAMPLE}</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={text}
          onChangeText={setText}
          placeholder="Colle ton tableau ici…"
          placeholderTextColor={colors.textDim}
          multiline
          textAlignVertical="top"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Pressable
          style={[styles.button, (busy || !text.trim()) && styles.buttonDisabled]}
          disabled={busy || !text.trim()}
          onPress={() => void handleImport()}
        >
          <Text style={styles.buttonText}>
            {busy ? "Import en cours…" : "Importer"}
          </Text>
        </Pressable>
        <Text style={styles.orLabel}>ou, sans rien copier :</Text>
        {SEED_LOTS.map((lot) => (
          <Pressable
            key={lot.label}
            style={[styles.secondaryButton, busy && styles.buttonDisabled]}
            disabled={busy}
            onPress={() => handleSeed(lot.seed, lot.label)}
          >
            <Text style={styles.secondaryButtonText}>
              Charger le lot « {lot.label} » ({lot.seed.length} lieux)
            </Text>
          </Pressable>
        ))}
        <Pressable
          onPress={() =>
            void Linking.openURL(
              "https://ou-danser-cette-nuit.vercel.app/questionnaire.html",
            )
          }
        >
          <Text style={styles.backLink}>
            📝 Questionnaire papier à imprimer pour les lieux
          </Text>
        </Pressable>
        {clubs.length > 0 ? (
          <Pressable
            style={[styles.dangerButton, busy && styles.buttonDisabled]}
            disabled={busy}
            onPress={handleClear}
          >
            <Text style={styles.dangerButtonText}>
              Vider toute la liste ({clubs.length} lieux)
            </Text>
          </Pressable>
        ) : null}
        {result ? <Text style={styles.result}>{result}</Text> : null}
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backLink}>← Retour à la liste</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

type ParsedRow = ReturnType<typeof parseCsv>[number];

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
  help: {
    color: colors.textDim,
    fontSize: 14,
    lineHeight: 20,
  },
  format: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 19,
  },
  exampleLabel: {
    color: colors.textDim,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  example: {
    color: colors.textDim,
    fontFamily: "monospace",
    fontSize: 12,
    lineHeight: 18,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: radius.s,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 14,
    paddingHorizontal: spacing.m,
    paddingVertical: 12,
    minHeight: 160,
    fontFamily: "monospace",
  },
  textArea: {
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.m,
    paddingVertical: 15,
    alignItems: "center",
  },
  orLabel: {
    color: colors.textDim,
    fontSize: 13,
    textAlign: "center",
  },
  secondaryButton: {
    backgroundColor: colors.chip,
    borderRadius: radius.m,
    paddingVertical: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.accent,
  },
  secondaryButtonText: {
    color: colors.accent,
    fontWeight: "700",
    fontSize: 15,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  dangerButton: {
    backgroundColor: "transparent",
    borderRadius: radius.m,
    paddingVertical: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  dangerButtonText: {
    color: colors.textDim,
    fontWeight: "600",
    fontSize: 15,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  result: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
  backLink: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    padding: spacing.s,
  },
});
