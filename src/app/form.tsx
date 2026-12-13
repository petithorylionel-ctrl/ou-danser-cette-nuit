import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useClubs } from "@/lib/clubs";
import { colors, radius, spacing } from "@/lib/theme";
import type { Club } from "@/types";

export default function ClubFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { clubs, loading, addClub, updateClub } = useClubs();

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.placeholder}>Chargement…</Text>
      </View>
    );
  }

  const existing = clubs.find((club) => club.id === id) ?? null;

  return <ClubForm key={existing?.id ?? "new"} existing={existing} addClub={addClub} updateClub={updateClub} />;
}

type FormData = Omit<Club, "id" | "updatedAt">;

function ClubForm({
  existing,
  addClub,
  updateClub,
}: {
  existing: Club | null;
  addClub: (data: FormData) => Promise<Club>;
  updateClub: (id: string, data: FormData) => Promise<void>;
}) {
  const router = useRouter();

  const [name, setName] = useState(existing?.name ?? "");
  const [address, setAddress] = useState(existing?.address ?? "");
  const [latitude, setLatitude] = useState(
    existing?.latitude === null || existing?.latitude === undefined ? "" : String(existing.latitude),
  );
  const [longitude, setLongitude] = useState(
    existing?.longitude === null || existing?.longitude === undefined
      ? ""
      : String(existing.longitude),
  );
  const [openingHours, setOpeningHours] = useState(existing?.openingHours ?? "");
  const [entryPrice, setEntryPrice] = useState(
    existing?.entryPrice === null || existing?.entryPrice === undefined ? "" : String(existing.entryPrice),
  );
  const [beerPrice, setBeerPrice] = useState(
    existing?.beerPrice === null || existing?.beerPrice === undefined ? "" : String(existing.beerPrice),
  );
  const [restrictions, setRestrictions] = useState(existing?.restrictions.join(", ") ?? "");
  const [phone, setPhone] = useState(existing?.phone ?? "");
  const [website, setWebsite] = useState(existing?.website ?? "");
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [events, setEvents] = useState(existing?.events ?? "");
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!name.trim()) {
      setError("Le nom de la discothèque est obligatoire.");
      return;
    }
    const parsedLatitude = parseOptionalNumber(latitude);
    const parsedLongitude = parseOptionalNumber(longitude);
    if (latitude.trim() && parsedLatitude === null) {
      setError("Latitude invalide (ex : 48.5734).");
      return;
    }
    if (longitude.trim() && parsedLongitude === null) {
      setError("Longitude invalide (ex : 7.7521).");
      return;
    }

    const data: FormData = {
      name: name.trim(),
      address: address.trim(),
      latitude: parsedLatitude,
      longitude: parsedLongitude,
      openingHours: openingHours.trim(),
      entryPrice: parseOptionalNumber(entryPrice),
      beerPrice: parseOptionalNumber(beerPrice),
      restrictions: restrictions
        .split(",")
        .map((restriction) => restriction.trim())
        .filter(Boolean),
      phone: phone.trim(),
      website: website.trim(),
      notes: notes.trim(),
      events: events.trim() || null,
    };

    if (existing) {
      await updateClub(existing.id, data);
    } else {
      await addClub(data);
    }
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Stack.Screen
        options={{ title: existing ? "Modifier la discothèque" : "Nouvelle discothèque" }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Field label="Nom *" value={name} onChangeText={setName} placeholder="Ex : Le Rhinoclub" />
        <Field
          label="Adresse"
          value={address}
          onChangeText={setAddress}
          placeholder="Ex : 3 rue du Jeu-des-Enfants, Strasbourg"
          multiline
        />
        <View style={styles.row}>
          <Field
            label="Latitude"
            value={latitude}
            onChangeText={setLatitude}
            placeholder="48.5734"
            keyboardType="numbers-and-punctuation"
            style={styles.flex}
          />
          <Field
            label="Longitude"
            value={longitude}
            onChangeText={setLongitude}
            placeholder="7.7521"
            keyboardType="numbers-and-punctuation"
            style={styles.flex}
          />
        </View>
        <Field
          label="Horaires"
          value={openingHours}
          onChangeText={setOpeningHours}
          placeholder="Ex : Ven–Sam 23h–5h"
        />
        <View style={styles.row}>
          <Field
            label="Prix d'entrée (€)"
            value={entryPrice}
            onChangeText={setEntryPrice}
            placeholder="15"
            keyboardType="decimal-pad"
            style={styles.flex}
          />
          <Field
            label="Prix de la bière (€)"
            value={beerPrice}
            onChangeText={setBeerPrice}
            placeholder="6"
            keyboardType="decimal-pad"
            style={styles.flex}
          />
        </View>
        <Field
          label="Restrictions (séparées par des virgules)"
          value={restrictions}
          onChangeText={setRestrictions}
          placeholder="Ex : +18, dress code, pièce d'identité"
        />
        <Field label="Téléphone" value={phone} onChangeText={setPhone} placeholder="03 88 00 00 00" />
        <Field label="Site web" value={website} onChangeText={setWebsite} placeholder="https://…" />
        <Field
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Ambiance, musique…"
          multiline
        />
        <Field
          label="Soirées / programme (thème, DJ… séparés par des virgules)"
          value={events}
          onChangeText={setEvents}
          placeholder="Ex : ven 21/6 — House, DJ Kayla · sam 22/6 — Soirée 90s"
          multiline
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Pressable style={styles.saveButton} onPress={() => void handleSave()}>
          <Text style={styles.saveButtonText}>
            {existing ? "Enregistrer les modifications" : "Ajouter la discothèque"}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  multiline = false,
  style,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "decimal-pad" | "numbers-and-punctuation";
  multiline?: boolean;
  style?: object;
}) {
  return (
    <View style={[styles.field, style]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.inputMultiline]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textDim}
        keyboardType={keyboardType}
        multiline={multiline}
      />
    </View>
  );
}

function parseOptionalNumber(value: string): number | null {
  const trimmed = value.trim().replace(",", ".");
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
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
  row: {
    flexDirection: "row",
    gap: spacing.m,
  },
  flex: {
    flex: 1,
  },
  field: {
    gap: spacing.xs,
  },
  label: {
    color: colors.textDim,
    fontSize: 13,
    fontWeight: "600",
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: radius.s,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 15,
    paddingHorizontal: spacing.m,
    paddingVertical: 12,
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  error: {
    color: colors.accent,
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: colors.accent,
    borderRadius: radius.m,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: spacing.s,
  },
  saveButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
});
