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

export const strasbourgSeedV2: SeedClub[] = [
  {
    name: "Le Live Club",
    address: "1 rue du Miroir, 67000 Strasbourg",
    latitude: null,
    longitude: null,
    openingHours: "Mer 23h-5h · Jeu-Sam 23h-7h · Dim-Mar fermé",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "03 88 38 52 15",
    website: "https://club-live.fr/",
    notes:
      "Institution des nuits strasbourgeoises depuis 2012, à deux pas de la cathédrale. Entrée gratuite avant minuit certains soirs, mercredi entrée gratuite toute la nuit. Le club qui ferme le plus tard de Strasbourg",
  },
  {
    name: "Le Karmen Camina",
    address: "4 cour des Cigarières, 67000 Strasbourg",
    latitude: null,
    longitude: null,
    openingHours: "Soirées Klub : 23h-6h30 (samedi et veilles de fête)",
    entryPrice: 13,
    beerPrice: null,
    restrictions: [],
    phone: "",
    website: "https://www.karmen-camina.eu/",
    notes:
      "Club électro de la Krutenau installé dans l'ancienne Manufacture des Tabacs : room club, grande salle et rooftop. Techno, house et lives, système Danley. Entrée possible jusqu'à 4h, casiers 2€, tarif selon soirée (12 à 18€)",
  },
  {
    name: "Le Studio Saglio",
    address: "16 rue Saglio, 67100 Strasbourg",
    latitude: null,
    longitude: null,
    openingHours: "Ven-Sam 22h-6h",
    entryPrice: null,
    beerPrice: null,
    restrictions: ["Interdit aux mineurs"],
    phone: "",
    website: "https://studiosaglio.fr/",
    notes:
      "Club techno historique du Neudorf (depuis 1993), son Funktion One, grande terrasse chauffée, mapping vidéo. Vestiaire 2€, toutes les tenues acceptées, billets solidaires deux fois par mois",
  },
  {
    name: "Le Gold Club",
    address: "Königsberger Strasse 16, 77694 Kehl (Allemagne)",
    latitude: null,
    longitude: null,
    openingHours: "Ven-Sam 23h-5h",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "06 50 59 49 28",
    website: "https://goldclubkehl.com/",
    notes:
      "L'ex-K3 : la grande boîte fréquentée par les Strasbourgeois, à 15 min en tram D. Navette gratuite aller-retour depuis la place de l'Étoile (départs 23h30, 0h, 0h30 ; retours 4h, 4h30, 5h). Carré VIP sur réservation",
  },
  {
    name: "Le K Club",
    address: "Siemensstraße 7, 77694 Kehl (Allemagne)",
    latitude: 48.5526,
    longitude: 7.8389,
    openingHours: "Ven-Sam 23h-5h",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "06 19 69 57 89",
    website: "http://k-clubkehl.com/",
    notes:
      "Ex-Kiss Club, club généraliste de Kehl-Sundheim : DJ sets, hip-hop, house et soirées à thème, tables VIP sur réservation",
  },
];
