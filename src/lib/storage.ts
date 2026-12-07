import AsyncStorage from "@react-native-async-storage/async-storage";

import type { Club } from "@/types";

const STORAGE_KEY = "clubs";

export async function loadClubs(): Promise<Club[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Club[]) : [];
  } catch {
    return [];
  }
}

export async function saveClubs(clubs: Club[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(clubs));
}
