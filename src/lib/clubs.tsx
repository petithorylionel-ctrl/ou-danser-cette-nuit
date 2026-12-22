import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import { strasbourgSeedV14 } from "@/data/strasbourg";
import { loadClubs, saveClubs } from "@/lib/storage";
import type { Club } from "@/types";

type ClubsContextValue = {
  clubs: Club[];
  loading: boolean;
  addClub: (club: Omit<Club, "id" | "updatedAt">) => Promise<Club>;
  updateClub: (id: string, club: Omit<Club, "id" | "updatedAt">) => Promise<void>;
  deleteClub: (id: string) => Promise<void>;
  clearClubs: () => Promise<void>;
};

const ClubsContext = createContext<ClubsContextValue | null>(null);

const createId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;

export function ClubsProvider({ children }: { children: React.ReactNode }) {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(true);
  const clubsRef = useRef<Club[]>([]);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      const loaded = await loadClubs();
      // Chargement automatique : les lieux manquants de la liste de référence
      // sont ajoutés au démarrage ; les ajouts manuels sont conservés.
      const normalize = (value: string) => value.trim().toLocaleLowerCase();
      const present = new Set(loaded.map((club) => normalize(club.name)));
      const manquants = strasbourgSeedV14.filter(
        (seed) => !present.has(normalize(seed.name)),
      );
      let liste = loaded;
      if (manquants.length > 0) {
        const now = Date.now();
        const ajoutes: Club[] = manquants.map((seed, index) => ({
          ...seed,
          id: `${now.toString(36)}-${index.toString(36)}-${Math.random().toString(36).slice(2, 9)}`,
          updatedAt: now,
        }));
        liste = [...loaded, ...ajoutes];
        try {
          await saveClubs(liste);
        } catch {
          // stockage indisponible : la liste reste en mémoire pour cette session
        }
      }
      if (!cancelled) {
        clubsRef.current = liste;
        setClubs(liste);
        setLoading(false);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback((next: Club[]) => {
    clubsRef.current = next;
    setClubs(next);
    return saveClubs(next);
  }, []);

  const addClub = useCallback(
    async (club: Omit<Club, "id" | "updatedAt">) => {
      const created: Club = { ...club, id: createId(), updatedAt: Date.now() };
      await persist([...clubsRef.current, created]);
      return created;
    },
    [persist],
  );

  const updateClub = useCallback(
    async (id: string, club: Omit<Club, "id" | "updatedAt">) => {
      await persist(
        clubsRef.current.map((existing) =>
          existing.id === id ? { ...existing, ...club, updatedAt: Date.now() } : existing,
        ),
      );
    },
    [persist],
  );

  const deleteClub = useCallback(
    async (id: string) => {
      await persist(clubsRef.current.filter((existing) => existing.id !== id));
    },
    [persist],
  );

  const clearClubs = useCallback(async () => {
    await persist([]);
  }, [persist]);

  const value = useMemo(
    () => ({ clubs, loading, addClub, updateClub, deleteClub, clearClubs }),
    [clubs, loading, addClub, updateClub, deleteClub, clearClubs],
  );

  return <ClubsContext.Provider value={value}>{children}</ClubsContext.Provider>;
}

export function useClubs(): ClubsContextValue {
  const value = useContext(ClubsContext);
  if (!value) {
    throw new Error("useClubs doit être utilisé dans un ClubsProvider");
  }
  return value;
}
