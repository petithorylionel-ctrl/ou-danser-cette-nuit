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
      "Café culturel et bar de la Krutenau. Programme les soirées « Les Mutants ont des oreilles », le premier samedi du mois",
    events:
      "Les Mutants ont des Oreilles — samedis 2/1, 6/2 et 6/3/2027 (premier samedi du mois)",
  },
  {
    name: "La Péniche Mécanique",
    address: "Presqu'île André-Malraux, 67100 Strasbourg (amarrée près du Barco Latino)",
    latitude: 48.5741,
    longitude: 7.7601,
    openingHours:
      "Mar-Mer 15h-23h · Jeu 15h-0h30 · Ven-Sam 15h-3h30 · Lun et Dim fermés (Dim : événements uniquement)",
    entryPrice: 5,
    beerPrice: 4.5,
    restrictions: ["Entrée payante les soirs de club (~5 €)"],
    phone: "",
    website: "https://penichemecanique.com/",
    notes:
      "Péniche Freycinet depuis 2020 : terrasse panoramique, bar-café dès 15h, concerts, stand-up et clubbing dans la cale. Bière maison Météor Rosée 4,50 €. Tram A/D Étoile-Bourse ou C/E Winston Churchill. Déc. : sam 19/12 FREAK MODE (5 DJs, 23h, 5 €). Programme sur penichemecanique.com",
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
  ...strasbourgSeed,
  {
    name: "Le Live Club",
    address: "1 rue du Miroir, 67000 Strasbourg",
    latitude: 48.5815,
    longitude: 7.7485,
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
    address: "4 cour des Cigarières (Manufacture des Tabacs), 67000 Strasbourg",
    latitude: 48.5809,
    longitude: 7.7583,
    openingHours: "Soirées Klub : Jeu 23h-2h30 · Ven 23h-4h · Sam 23h-6h30",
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
    latitude: 48.5566,
    longitude: 7.7402,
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
    latitude: 48.5768,
    longitude: 7.8123,
    openingHours: "Ven-Sam 23h-5h",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "06 50 59 49 28",
    website: "https://goldclubkehl.com/",
    notes:
      "L'ex-K3 : la grande boîte fréquentée par les Strasbourgeois, à 15 min en tram D. Navette gratuite aller-retour depuis la place de l'Étoile (départs 23h30, 0h, 0h30 ; retours 4h, 4h30, 5h). Carré VIP sur réservation. Position : face au McDonald's du n°17, à côté du parking du Lidl (n°22), vers le carrefour Geiger — à confirmer sur place",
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
      "Ex-Kiss Club, club généraliste de Kehl-Sundheim : DJ sets, hip-hop, house et soirées à thème, tables VIP sur réservation. Incendié dans la nuit du 28 au 29 mars 2026 (750 personnes évacuées, enquête en cours) — statut et réouverture à confirmer",
  },
];

export const strasbourgSeedV3: SeedClub[] = [
  ...strasbourgSeedV2,
  {
    name: "Le KALT",
    address: "1 rue La Fayette, 67100 Strasbourg",
    latitude: 48.5609,
    longitude: 7.7451,
    openingHours: "Samedi 23h-7h",
    entryPrice: null,
    beerPrice: null,
    restrictions: ["Interdit aux mineurs"],
    phone: "03 88 39 51 01",
    website: "https://www.k-alt.com/",
    notes:
      "Club techno de la Plaine des Bouchers installé dans une ancienne usine, surnommé le petit Berghain strasbourgeois. Funktion One, house, techno, ambient, expositions et performances. Ambiance inclusive",
  },
  {
    name: "La Salamandre",
    address: "3 rue Paul Janet, 67000 Strasbourg",
    latitude: 48.58,
    longitude: 7.7585,
    openingHours: "Jeu-Sam 23h-7h",
    entryPrice: null,
    beerPrice: null,
    restrictions: ["Sélection à l'entrée selon l'âge (avis personnel : « pas d'adultes dans la pièce »)"],
    phone: "",
    website: "",
    notes:
      "Mini club de la Krutenau, électro aux accents berlinois. On peut y manger toute la nuit et le Bionic Bar prépare les cocktails avec un bras robotisé. Note personnelle : politique d'entrée à la porte jugée ségrégative selon l'âge",
  },
  {
    name: "Le Barco Latino",
    address: "11 Presqu'île André-Malraux, 67100 Strasbourg",
    latitude: 48.5742,
    longitude: 7.7609,
    openingHours: "Soirées dansantes et DJ sets latino : ven-sam (horaires variables)",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "03 88 23 59 06",
    website: "http://www.barcolatino.fr/",
    notes:
      "Péniche cubaine amarrée face à la médiathèque Malraux : mojitos, tapas, salsa et rythmes latinos sur la grande terrasse sur les quais",
  },
  {
    name: "L'Orée 85",
    address: "32 impasse de l'Écluse, 67200 Strasbourg",
    latitude: 48.5692,
    longitude: 7.7347,
    openingHours:
      "Avril-septembre : Mer-Jeu 16h-23h · Ven-Sam 16h-1h30 · Dim 15h-23h · hors saison : événements et privatisation",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "06 59 47 16 53",
    website: "https://www.oree85.org/",
    notes:
      "Tiers-lieu culturel au bord du canal du Rhône au Rhin (Elsau) : resto-café-bar, ferme urbaine, concerts live jazz, rock et musiques du monde. Vérifier l'ouverture : le lieu a été en travaux",
  },
  {
    name: "Le Social Bar",
    address: "69 rue du Faubourg-de-Pierre, 67000 Strasbourg",
    latitude: 48.5901,
    longitude: 7.7446,
    openingHours: "Mar-Sam 17h-1h · Lun-Dim fermé",
    entryPrice: null,
    beerPrice: 3,
    restrictions: [],
    phone: "03 88 25 56 41",
    website: "https://www.social-bar.org/strasbourg/",
    notes:
      "Bar festif et coopératif du quartier gare/Neustadt : deux salles, scène, terrasse sur une petite place, DJ et soirées quasi tous les soirs, happy hour 17h-20h, pinte dès 3€. Contact : strasbourg@social-bar.org",
  },
  {
    name: "Le Journal",
    address: "Straßburger Str. 9, 77694 Kehl (Allemagne)",
    latitude: 48.5765,
    longitude: 7.8082,
    openingHours: "Tous les jours dès 9h · ferme à 3h en semaine · ferme à 5h le week-end",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "",
    website: "https://www.facebook.com/lejournalkehl/",
    notes:
      "Bar-restaurant-salle de concerts bilingue français-allemand, à deux pas du tram D : jazz, rock, reggae, punk, électro, karaoké et soirées jeux (programmation de l'association A l'EST chaque mois)",
  },
];

export const strasbourgSeedV4: SeedClub[] = [
  ...strasbourgSeedV3,
  {
    name: "La Réserve 1862",
    address: "25 rue des Tonneliers, 67000 Strasbourg",
    latitude: 48.5819,
    longitude: 7.7462,
    openingHours: "Mer-Sam 23h30-6h",
    entryPrice: null,
    beerPrice: null,
    restrictions: [
      "Public visé 18-25 ans : sélection à l'entrée selon l'âge (avis personnel)",
    ],
    phone: "06 48 42 71 13",
    website: "",
    notes:
      "Club proche de la place Gutenberg, trois espaces rénovés, vodka-Red Bull 10€. Fermeture administrative signalée (nuisances, ordre public) : à vérifier. Avis personnel : je n'y entre plus pour les mêmes raisons qu'à la Salamandre — ségrégation anti-vieux à la porte ; visiblement on préfère les jeunes ivres morts, voire sous stimulants, aux adultes",
  },
  {
    name: "Le Next Club",
    address: "Place des Moulins, 67000 Strasbourg",
    latitude: 48.5797,
    longitude: 7.7373,
    openingHours: "Ven-Sam 23h30-5h · jeudis Student Party ponctuels dès 23h",
    entryPrice: null,
    beerPrice: null,
    restrictions: [
      "18+ : pièce d'identité obligatoire",
      "Tenue soignée exigée : jogging, sweats à capuche et chaussures de sport refusés",
    ],
    phone: "06 01 04 02 42",
    website: "https://nextclub.fr",
    notes:
      "Institution de la Petite France depuis 1972, Place des Moulins. Entrée 12-20€ selon soirée ; étudiants et filles 5€ avec une conso (avant 1h le vendredi, avant minuit le samedi). Bouteilles dès 70€, tables VIP sur réservation",
  },
];

export const strasbourgSeedV5: SeedClub[] = [
  ...strasbourgSeedV4,
  {
    name: "La Grenze",
    address: "23 rue Georges Wodli, 67000 Strasbourg",
    latitude: 48.5896,
    longitude: 7.7335,
    openingHours:
      "Printemps-été : Mer-Sam 17h-0h30 · Dim 15h-21h · automne : ouverture les jours d'événements uniquement",
    entryPrice: null,
    beerPrice: null,
    restrictions: ["Lieu inclusif, zéro tolérance harcèlement et discriminations"],
    phone: "",
    website: "https://www.lagrenze.eu/",
    notes:
      "Graaande terrasse culturelle et salle de concert à but non lucratif sur une friche SNCF, près du quartier gare : DJ sets, concerts, ateliers, apéros dansants, cantine. Prix libres, ambiance bienveillante. Accessible PMR",
  },
  {
    name: "L'Elastic Bar",
    address: "27 rue des Orphelins, 67000 Strasbourg",
    latitude: 48.5797,
    longitude: 7.7557,
    openingHours: "Mar-Ven 17h-4h · Sam 20h-4h · Dim-Lun fermé",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "",
    website: "https://www.elastic-bar.fr/",
    notes:
      "Bar-club underground mythique de la Krutenau, déco tattoo : concerts rock, du fifties au hardcore, électro, power manouche, DJs. Entrée souvent 5€ pour les concerts. Esprit indé et crew éclectique",
  },
  {
    name: "Le Korrigan",
    address: "20 rue du Vieux Marché aux Grains, 67000 Strasbourg",
    latitude: 48.5817,
    longitude: 7.7444,
    openingHours: "Mar-Sam 22h-4h · Dim-Lun fermé",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "03 92 01 83 74",
    website: "https://www.facebook.com/lekorrigan.strasbourg/",
    notes:
      "Bar festif et dansant populaire à deux pas de la cathédrale : caveau, terrasse, punch maison, cocktails, happy hour 22h-minuit. Deux pièces (une pour danser, une plus calme). Le bar des fins de soirée, souvent gratuit (2-5€ les soirées spéciales). Peu de monde avant minuit",
  },
  {
    name: "Le Rafiot",
    address: "Quai des Pêcheurs (péniche, près du pont du Théâtre), 67000 Strasbourg",
    latitude: 48.5834,
    longitude: 7.7580,
    openingHours:
      "Tous les jours 11h-1h30 · Le Rafiot Club : Jeu-Sam 22h-4h (et veilles de férié)",
    entryPrice: null,
    beerPrice: 4.5,
    restrictions: ["Entrée gratuite le vendredi · payante les autres soirs"],
    phone: "03 88 36 36 16",
    website: "https://rafiot.net/",
    notes:
      "Péniche bar-restaurant-club amarrée sur l'Ill : tapas, terrasses sur les ponts, live et DJ sets le week-end dans la partie club. Soirées étudiantes les mercredis et jeudis. Bière 4,50€ servie en gobelet, vestiaire 2€, entrée gratuite le vendredi. Avis de soirée : musique house sans finesse. De l'after-dîner à la danse, au fil de l'eau",
    events: "Sam 26/12 : Tal Stef & DJ Link, soirée house — entrée gratuite à partir de 23h · Soirées étudiantes les mercredis et jeudis · Le Rafiot Club (house / DJ sets) du jeudi au samedi dès 22h",
  },
];

export const strasbourgSeedV6: SeedClub[] = [
  ...strasbourgSeedV5,
  {
    name: "Le R Club",
    address: "24 Place des Halles, 67000 Strasbourg",
    latitude: 48.5853,
    longitude: 7.7421,
    openingHours:
      "Jeu, Ven, Sam et veilles de férié : 23h-6h",
    entryPrice: 10,
    beerPrice: null,
    restrictions: [
      "Tenue élégante requise",
    ],
    phone: "",
    website: "https://www.r-club.fr",
    notes:
      "Discothèque emblématique du centre (depuis 1998), place des Halles, parking P2 à quelques mètres : DJ résidents et invités, soirées à thème, cocktails signature, tables VIP sur réservation (fortement recommandée). Entrée 10€ sans conso, 15€ avec boisson incluse, vestiaire 2€. Ferme à 6h",
  },
  {
    name: "Le Délirium",
    address: "5 Quai de Paris, 67000 Strasbourg",
    latitude: 48.5846,
    longitude: 7.7421,
    openingHours:
      "Lun-Mer 17h-2h · Jeu-Sam 17h-4h (horaires variables selon sources)",
    entryPrice: null,
    beerPrice: 3,
    restrictions: [
      "Jogging signalé refusé à l'entrée par certains avis",
    ],
    phone: "",
    website: "https://deliriumcafestrasbourg.fr/",
    notes:
      "L'immense bar à bières belge sur les bords de l'Ill (depuis 2017) : plus de 400 bières (42 en pression), bar à cocktails (8€) et à shooters (2,50€), planches fromage-charcuterie. Happy hour 7j/7 17h-20h, pintes dès 3€. Vendredis et samedis DJ toute la nuit, dimanche salsa + DJ set. Ambiance conviviale, ouvert à tous",
  },
];

export const strasbourgSeedV7: SeedClub[] = [
  ...strasbourgSeedV6,
  {
    name: "Le Hoop",
    address: "7 rue de l'Arc-en-Ciel, 67000 Strasbourg",
    latitude: 48.5836,
    longitude: 7.7477,
    openingHours:
      "Dès 20h · ferme 1h-1h30 en semaine, 3h30-4h le week-end (horaires variables selon soirs)",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "",
    website: "https://www.facebook.com/HoopBar/",
    notes:
      "Bar-club vintage années 60 dans l'ancien Mudd (depuis 2020), fondé par Éric Husser (co-créateur du Délirium) et Thierry Omeyer : bar tout en longueur, canapés, fumoir ventilé, dancefloor au sous-sol, cocktails, tapas et bières introuvables ailleurs. Un soir, un style : des années 80 aux années 2000",
  },
  {
    name: "Le Café des Anges",
    address: "5 rue Sainte-Catherine, 67000 Strasbourg",
    latitude: 48.581,
    longitude: 7.7572,
    openingHours:
      "Mer-Jeu 23h-5h · Ven-Sam 23h-7h · ouvert aussi certains dimanches (jusqu'à 5h)",
    entryPrice: null,
    beerPrice: null,
    restrictions: [
      "Sélection à l'entrée signalée par des avis",
    ],
    phone: "03 88 36 11 69",
    website: "https://www.cafe-des-anges.fr/",
    notes:
      "Petit club de la Krutenau, en plein cœur du quartier des bars : entrée gratuite, résa par Instagram ou Facebook, DJ et soirées à thème variées. Ouvert très tard le week-end, jusqu'à 7h",
  },
  {
    name: "Le Fat Black Pussycat",
    address: "3 rue Klein, 67000 Strasbourg",
    latitude: 48.5786,
    longitude: 7.7529,
    openingHours:
      "Mar-Sam dès 18h, ferme à 4h · Dim 22h-4h (fermé lundi, horaires variables selon sources)",
    entryPrice: null,
    beerPrice: 5,
    restrictions: [],
    phone: "03 88 16 25 60",
    website: "",
    notes:
      "Bar rock underground du quartier Bourse, près de la place d'Austerlitz (depuis 2012) : concerts live et DJ sets hip-hop, funk et électro, excellents cocktails, terrasse, pinte 5€. L'adresse des oiseaux de nuit",
  },
  {
    name: "Le Living Room",
    address: "11 rue des Balayeurs, 67000 Strasbourg",
    latitude: 48.5809,
    longitude: 7.7637,
    openingHours: "Mer-Sam 21h-4h",
    entryPrice: null,
    beerPrice: null,
    restrictions: [
      "Tenue correcte exigée (portier à l'entrée)",
    ],
    phone: "03 88 24 10 10",
    website: "",
    notes:
      "Bar-club lounge rétro-chic aux tons rouges de la Krutenau, incontournable des clubbers et étudiants (proche de la fac) : house et électro commerciale, DJ sets, fauteuils douillets, entrée gratuite habituellement. Très bondé le samedi. Vestiaire : espace gratuit non surveillé — deux tringles avec cintres, dans la salle avant l'accès aux toilettes, au niveau du bar",
  },
];

export const strasbourgSeedV8: SeedClub[] = [
  ...strasbourgSeedV7,
  {
    name: "Le Blue Moon",
    address: "24 rue des Poules, 67000 Strasbourg",
    latitude: 48.5795,
    longitude: 7.7565,
    openingHours:
      "Lun-Mer 17h-0h · Jeu-Ven 17h-3h · Sam 18h-3h · Dim fermé",
    entryPrice: null,
    beerPrice: 3,
    restrictions: [],
    phone: "03 67 97 71 74",
    website: "https://www.instagram.com/bluemoonstrasbourg/",
    notes:
      "Bar à cocktails réputé de la Krutenau, à deux pas de la place d'Austerlitz : cocktails frais et originaux, mocktails sur mesure, billard, terrasse, esprit rock avec petite scène live et concerts. Happy hour, la salle de concert rock qui ne dit pas son nom",
  },
  {
    name: "Bar Le Festival",
    address: "4 rue Sainte-Catherine, 67000 Strasbourg",
    latitude: 48.5801,
    longitude: 7.7568,
    openingHours: "Jeu-Sam 23h-4h (certaines sources annoncent une ouverture dès 17h ou 22h)",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "03 88 16 54 37",
    website: "https://strasbourgfestival.com/",
    notes:
      "Bar mythique de la rue Sainte-Catherine depuis 1989, au cœur du quartier des bars de la Krutenau : cocktails originaux, planches charcuterie-fromage, before puis soirée. L'équipe (bar et videur) est saluée comme respectueuse par les habitués",
  },
];

export const strasbourgSeedV9: SeedClub[] = [
  ...strasbourgSeedV8,
  {
    name: "Le Molodoï",
    address: "19 rue du Ban de la Roche, 67000 Strasbourg",
    latitude: 48.5756,
    longitude: 7.7293,
    openingHours:
      "Soirées et concerts : ouverture dès 20h, généralement jusqu'à 2h (horaires variables selon événements)",
    entryPrice: 6,
    beerPrice: null,
    restrictions: [],
    phone: "03 88 22 10 07",
    website: "https://www.molodoi.net",
    notes:
      "Lieu emblématique autogéré depuis 1994, au cœur du complexe de la Laiterie : concerts rock, punk, metal, dub et soirées électro, théâtre, débats. Bar pas cher, PAF entre 5 et 8 € maximum, soirées ouvertes à toutes et tous sans discrimination. Programme sur molodoi.net",
  },
];

export const strasbourgSeedV10: SeedClub[] = [
  ...strasbourgSeedV9,
  {
    name: "So Crazy Club",
    address: "8 passage de Londres, 67000 Strasbourg (quartier Esplanade)",
    latitude: 48.5772,
    longitude: 7.7711,
    openingHours: "Ven-Sam 23h-5h",
    entryPrice: 10,
    beerPrice: null,
    restrictions: [],
    phone: "06 84 69 79 60",
    website: "https://www.facebook.com/socrazyclub/",
    notes:
      "Discothèque-club du quartier Esplanade (exploité par la SPYL), gay friendly ouvert à toutes et tous : house, tech-house, techno, ambiances 90-2000. PAF variable selon soirées : 5 € avant minuit, 10 € après. À vérifier sur place : la page Facebook annonce une fermeture définitive mais Shotgun et les agendas culturels listent encore des événements récents",
  },
];

export const strasbourgSeedV11: SeedClub[] = [
  ...strasbourgSeedV10,
  {
    name: "Quai de Scène",
    address: "5 quai du Général Koenig, 67000 Strasbourg (face à la presqu'île Malraux)",
    latitude: 48.5753,
    longitude: 7.7577,
    openingHours:
      "Mer 18h-1h30 · autres jours : selon spectacles et soirées (clubbing, salsa, karaoké)",
    entryPrice: 11,
    beerPrice: null,
    restrictions: [],
    phone: "03 88 25 67 69",
    website: "https://spectacles.quaidescene.fr/programmation",
    notes:
      "Théâtre-salle de spectacles pluridisciplinaire ouvert en janvier 2025 : 3 salles modulables, bar à cocktails et tapas, terrasse de 100 places. La soirée peut devenir dansante : soirées clubbing (~11 €), vendredis salsa gratuits (un vendredi par mois, Son del Quai & DJ Pa'lo'Combia), karaokés gratuits, cabarets drag, Nid du Jazz. Programme sur spectacles.quaidescene.fr. Position à confirmer sur le quai (repère : face à la presqu'île Malraux, tram A/D Étoile-Bourse)",
  },
];

export const strasbourgSeedV12: SeedClub[] = [
  ...strasbourgSeedV11,
  {
    name: "K Beach Kehl",
    address: "Hafenstraße 2, 77694 Kehl (Allemagne)",
    latitude: 48.575,
    longitude: 7.804,
    openingHours:
      "Bar de plage saisonnier : ouvert l'été, fermé le reste de l'année (saison 2026 terminée, réouverture annoncée pour 2027)",
    entryPrice: null,
    beerPrice: null,
    restrictions: ["Ouvert en saison estivale uniquement"],
    phone: "06 18 25 90 47",
    website: "https://www.k-beach.com/",
    notes:
      "Beach bar sur les quais du Rhin à Kehl, à 200 m au nord-est du pont de l'Europe : sable, palmiers, bassin, beach-volley, transats, cocktails et restauration — ambiance « comme à la plage ». Même équipe que le Gold Club (Noctis GmbH). Panneau sur place : « Season 2026 closed, see you in 2027 »",
  },
];

export const strasbourgSeedV13: SeedClub[] = [
  ...strasbourgSeedV12,
  {
    name: "La Cita Kehl",
    address: "Kinzigstraße 35, 77694 Kehl (Allemagne)",
    latitude: 48.576,
    longitude: 7.8115,
    openingHours:
      "Sam 21h-3h (soirées salsa-bachata) · Mar-Mer 20h-22h (cours de danse)",
    entryPrice: null,
    beerPrice: null,
    restrictions: [],
    phone: "06 25 72 69 62",
    website: "https://www.facebook.com/clublatinostrasbourg/",
    notes:
      "Salle de danse latino au premier étage (parquet, climatisée) au cœur du centre-ville de Kehl : soirées 50 % salsa / 50 % bachata avec DJ Miguel « El Nene » et DJ Latin Danse (Casa Latina), cours de bachata et salsa pour débutants et intermédiaires. Communauté franco-allemande animée par Club Latino Strasbourg Kehl. Parking gratuit à côté du centre commercial, arrêt tram D Kehl Bahnhof, 15 min à vélo depuis Strasbourg. Repère : en face du centre commercial City Center Kehl — position à confirmer sur place",
  },
];

// Liste complète consolidée (35 lieux) — sert au lot « Tout » et au chargement automatique
export const strasbourgSeedV14: SeedClub[] = [...strasbourgSeedV13];
