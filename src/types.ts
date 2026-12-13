export type Club = {
  id: string;
  name: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  openingHours: string;
  entryPrice: number | null;
  beerPrice: number | null;
  restrictions: string[];
  phone: string;
  website: string;
  notes: string;
  events?: string | null;
  updatedAt: number;
};

export const emptyClub = (): Omit<Club, "id" | "updatedAt"> => ({
  name: "",
  address: "",
  latitude: null,
  longitude: null,
  openingHours: "",
  entryPrice: null,
  beerPrice: null,
  restrictions: [],
  phone: "",
  website: "",
  notes: "",
  events: null,
});
