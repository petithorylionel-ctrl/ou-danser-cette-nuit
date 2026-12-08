import type { Club } from "@/types";

export type SeedClub = Omit<Club, "id" | "updatedAt">;

export const strasbourgSeed: SeedClub[] = [
  {
    name: "La Kulture",
    address: "9 rue des Bateliers, 67000 Strasbourg",
    latitude: 48.5807,
    longitude: 7.7552,
    openingHours:
      "Café : Lun-Mer 8h-1h · Jeu-Sam 8h-3h30 · Dim 8h-18h · Club (sous-sol) : jeudi, vendredi, samedi",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "03 90 40 49 36",
    website: "https://www.la-kulture.com/",
    notes:
      "Café-bar-club de la Krutenau, DJ sets au sous-sol. Déc. : 12/12 HOUSE NATION, 19/12 Techhouse (Madam Berlin), 25/12 Big Bang nuit libre",
  },
  {
    name: "La Planque",
    address: "22 bis rue des Balayeurs, 67000 Strasbourg",
    latitude: 48.5811,
    longitude: 7.7643,
    openingHours: "Mar-Jeu 17h-0h30 · Ven-Sam 17h-1h30 · Dim-Lun fermé",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "03 88 75 94 46",
    website: "",
    notes:
      "Café culturel et bar de la Krutenau. Programme les soirées « Les Mutants ont des oreilles » — prochaine : samedi 12/12",
  },
  {
    name: "La Péniche Mécanique",
    address: "Presqu'île André-Malraux, 67100 Strasbourg",
    latitude: 48.5798,
    longitude: 7.7597,
    openingHours: "Soirées club : 23h-4h",
    entryPrice: 7,
    beerPrice: null,
    restrictions: ["Entrée payante les soirs de club"],
    phone: "",
    website: "https://penichemecanique.com/",
    notes:
      "Bar-café-terrasse flottant : concerts, stand-up, soirées drag et clubbing dans la cale. Rénovée début 2026",
  },
  {
    name: "Le Barberousse",
    address: "6 rue du Faisan, 67000 Strasbourg",
    latitude: 48.5821,
    longitude: 7.7488,
    openingHours: "Mar-Mer 21h-2h · Jeu-Sam 21h-4h · Dim-Lun fermé",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "",
    website: "",
    notes:
      "Bar à rhum thème pirate : rhums arrangés et planteurs, happy hour 19h-21h, piste de danse jusqu'à 4h",
  },
  {
    name: "La Tempête",
    address: "5 rue des Couples, 67000 Strasbourg",
    latitude: 48.5805,
    longitude: 7.7618,
    openingHours: "Mer-Dim 21h-4h · Lun-Mar fermé",
    entryPrice: null,
    beerPrice: null,
    restrictions: ["LGBTQIA+ friendly"],
    phone: "09 74 64 18 53",
    website: "",
    notes: "Mini club + cocktails sur mesure. DJ sets techno, house, latino",
  },
];
