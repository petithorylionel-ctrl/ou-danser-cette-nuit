import { useRouter, Stack } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";

import { parseCsv } from "@/lib/csv";
import { useClubs } from "@/lib/clubs";
import { strasbourgSeed } from "@/data/strasbourg";
import { colors, radius, spacing } from "@/lib/theme";

const EXAMPLE = `nom;adresse;latitude;longitude;horaires;prix_entree;prix_biere;restrictions;telephone;site_web;notes
Le Barberousse;6 rue du Faisan, 67000 Strasbourg;48.5821;7.7488;Mar-Mer 21h-2h · Jeu-Sam 21h-4h;;;;;Bar à rhum thème pirate`;

export default function ImportScreen() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { addClub } = useClubs();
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

  const handleSeed = async () => {
    setBusy(true);
    for (const club of strasbourgSeed) {
      await addClub(club);
    }
    setBusy(false);
    setText("");
    setResult(
      `${strasbourgSeed.length} discothèques du lot « Strasbourg v1 » ajoutées. Astuce : un lieu déjà présent serait en double — supprime le doublon depuis sa fiche.`,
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
        <Pressable
          style={[styles.secondaryButton, busy && styles.buttonDisabled]}
          disabled={busy}
          onPress={() => void handleSeed()}
        >
          <Text style={styles.secondaryButtonText}>
            Charger le lot « Strasbourg v1 » ({strasbourgSeed.length} lieux)
          </Text>
        </Pressable>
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
