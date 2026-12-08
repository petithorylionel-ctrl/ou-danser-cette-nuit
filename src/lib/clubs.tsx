import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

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

  useEffect(() => {
    loadClubs().then((loaded) => {
      setClubs(loaded);
      setLoading(false);
    });
  }, []);

  const persist = useCallback((next: Club[]) => {
    setClubs(next);
    return saveClubs(next);
  }, []);

  const addClub = useCallback(
    async (club: Omit<Club, "id" | "updatedAt">) => {
      const created: Club = { ...club, id: createId(), updatedAt: Date.now() };
      await persist([...clubs, created]);
      return created;
    },
    [clubs, persist],
  );

  const updateClub = useCallback(
    async (id: string, club: Omit<Club, "id" | "updatedAt">) => {
      await persist(
        clubs.map((existing) =>
          existing.id === id ? { ...existing, ...club, updatedAt: Date.now() } : existing,
        ),
      );
    },
    [clubs, persist],
  );

  const deleteClub = useCallback(
    async (id: string) => {
      await persist(clubs.filter((existing) => existing.id !== id));
    },
    [clubs, persist],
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
