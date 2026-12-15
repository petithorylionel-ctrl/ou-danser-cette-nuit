export type StreetLine = {
  name?: string;
  water?: boolean;
  tram?: string;
  width?: number;
  points: { latitude: number; longitude: number }[];
};

export type MapArea = {
  name?: string;
  points: { latitude: number; longitude: number }[];
};

export type MapLabel = {
  text: string;
  latitude: number;
  longitude: number;
};

export const strasbourgAreas: MapArea[] = [
  {
    name: "Grande Île",
    points: [
      { latitude: 48.5832, longitude: 7.7450 },
      { latitude: 48.5850, longitude: 7.7475 },
      { latitude: 48.5852, longitude: 7.7540 },
      { latitude: 48.5842, longitude: 7.7570 },
      { latitude: 48.5815, longitude: 7.7588 },
      { latitude: 48.5780, longitude: 7.7580 },
      { latitude: 48.5752, longitude: 7.7545 },
      { latitude: 48.5744, longitude: 7.7495 },
      { latitude: 48.5752, longitude: 7.7452 },
      { latitude: 48.5772, longitude: 7.7422 },
      { latitude: 48.5800, longitude: 7.7418 },
      { latitude: 48.5822, longitude: 7.7432 },
    ],
  },
];

export const mapLabels: MapLabel[] = [
  { text: "Grande Île", latitude: 48.5803, longitude: 7.7495 },
  { text: "Le Rhin", latitude: 48.5960, longitude: 7.8075 },
  { text: "Kehl (Allemagne)", latitude: 48.5695, longitude: 7.8245 },
  { text: "Neudorf", latitude: 48.5650, longitude: 7.7560 },
  { text: "Neuhof", latitude: 48.5545, longitude: 7.7520 },
  { text: "Krutenau", latitude: 48.5785, longitude: 7.7660 },
];

export const strasbourgStreets: StreetLine[] = [
  {
    name: "le Rhin",
    water: true,
    width: 13,
    points: [
      { latitude: 48.6050, longitude: 7.7955 },
      { latitude: 48.5950, longitude: 7.7990 },
      { latitude: 48.5800, longitude: 7.8060 },
      { latitude: 48.5740, longitude: 7.8130 },
      { latitude: 48.5600, longitude: 7.8185 },
      { latitude: 48.5450, longitude: 7.8250 },
      { latitude: 48.5350, longitude: 7.8300 },
    ],
  },
  {
    name: "l'Ill (bras des quais Bateliers · Pêcheurs)",
    water: true,
    width: 6,
    points: [
      { latitude: 48.5720, longitude: 7.7595 },
      { latitude: 48.5750, longitude: 7.7608 },
      { latitude: 48.5790, longitude: 7.7612 },
      { latitude: 48.5820, longitude: 7.7598 },
      { latitude: 48.5845, longitude: 7.7582 },
      { latitude: 48.5855, longitude: 7.7545 },
      { latitude: 48.5852, longitude: 7.7472 },
      { latitude: 48.5832, longitude: 7.7448 },
    ],
  },
  {
    name: "l'Ill (bras ouest · Petite France)",
    water: true,
    width: 6,
    points: [
      { latitude: 48.5832, longitude: 7.7448 },
      { latitude: 48.5800, longitude: 7.7408 },
      { latitude: 48.5778, longitude: 7.7398 },
      { latitude: 48.5755, longitude: 7.7422 },
      { latitude: 48.5742, longitude: 7.7462 },
      { latitude: 48.5700, longitude: 7.7470 },
      { latitude: 48.5640, longitude: 7.7465 },
      { latitude: 48.5560, longitude: 7.7442 },
      { latitude: 48.5480, longitude: 7.7422 },
    ],
  },
  {
    name: "canal de dérivation",
    water: true,
    width: 5,
    points: [
      { latitude: 48.5832, longitude: 7.7448 },
      { latitude: 48.5862, longitude: 7.7422 },
      { latitude: 48.5900, longitude: 7.7402 },
      { latitude: 48.5945, longitude: 7.7392 },
      { latitude: 48.5990, longitude: 7.7402 },
    ],
  },
  {
    name: "Grand'Rue",
    points: [
      { latitude: 48.5832, longitude: 7.7350 },
      { latitude: 48.5820, longitude: 7.7440 },
      { latitude: 48.5813, longitude: 7.7510 },
      { latitude: 48.5806, longitude: 7.7580 },
    ],
  },
  {
    name: "les Quais",
    points: [
      { latitude: 48.5800, longitude: 7.7400 },
      { latitude: 48.5789, longitude: 7.7475 },
      { latitude: 48.5788, longitude: 7.7540 },
      { latitude: 48.5800, longitude: 7.7600 },
      { latitude: 48.5812, longitude: 7.7650 },
    ],
  },
  {
    name: "rue des Grandes Arcades",
    points: [
      { latitude: 48.5842, longitude: 7.7482 },
      { latitude: 48.5818, longitude: 7.7480 },
      { latitude: 48.5798, longitude: 7.7470 },
    ],
  },
  {
    name: "Route du Rhin",
    points: [
      { latitude: 48.5782, longitude: 7.7590 },
      { latitude: 48.5762, longitude: 7.7700 },
      { latitude: 48.5752, longitude: 7.7840 },
      { latitude: 48.5745, longitude: 7.7960 },
      { latitude: 48.5742, longitude: 7.8060 },
    ],
  },
  {
    name: "Straßburger Str. (Kehl)",
    points: [
      { latitude: 48.5742, longitude: 7.8080 },
      { latitude: 48.5752, longitude: 7.8140 },
      { latitude: 48.5768, longitude: 7.8175 },
    ],
  },
  {
    name: "Avenue de Colmar",
    points: [
      { latitude: 48.5768, longitude: 7.7428 },
      { latitude: 48.5710, longitude: 7.7340 },
      { latitude: 48.5655, longitude: 7.7295 },
    ],
  },
  {
    name: "route du Rhône au Rhin",
    points: [
      { latitude: 48.5735, longitude: 7.7570 },
      { latitude: 48.5705, longitude: 7.7450 },
      { latitude: 48.5692, longitude: 7.7360 },
      { latitude: 48.5665, longitude: 7.7300 },
    ],
  },
  {
    name: "rue de la Krutenau",
    points: [
      { latitude: 48.5787, longitude: 7.7520 },
      { latitude: 48.5800, longitude: 7.7580 },
      { latitude: 48.5810, longitude: 7.7635 },
    ],
  },
  {
    name: "rue Sainte-Catherine",
    points: [
      { latitude: 48.5818, longitude: 7.7538 },
      { latitude: 48.5835, longitude: 7.7568 },
      { latitude: 48.5842, longitude: 7.7588 },
    ],
  },
  {
    name: "rue La Fayette",
    points: [
      { latitude: 48.5652, longitude: 7.7438 },
      { latitude: 48.5609, longitude: 7.7451 },
      { latitude: 48.5568, longitude: 7.7462 },
    ],
  },
  {
    name: "rue de l'Arc-en-Ciel",
    points: [
      { latitude: 48.5862, longitude: 7.7355 },
      { latitude: 48.5850, longitude: 7.7388 },
      { latitude: 48.5843, longitude: 7.7412 },
    ],
  },
  {
    name: "route de Schirmeck",
    points: [
      { latitude: 48.5752, longitude: 7.7522 },
      { latitude: 48.5710, longitude: 7.7440 },
      { latitude: 48.5688, longitude: 7.7382 },
    ],
  },
  {
    name: "Rheinstraße (Kehl)",
    points: [
      { latitude: 48.5732, longitude: 7.8125 },
      { latitude: 48.5758, longitude: 7.8165 },
      { latitude: 48.5772, longitude: 7.8190 },
    ],
  },
  {
    name: "Tram D → Kehl",
    tram: "D",
    points: [
      { latitude: 48.5849, longitude: 7.7487 },
      { latitude: 48.5810, longitude: 7.7518 },
      { latitude: 48.5775, longitude: 7.7608 },
      { latitude: 48.5735, longitude: 7.7830 },
      { latitude: 48.5728, longitude: 7.7985 },
      { latitude: 48.5735, longitude: 7.8140 },
    ],
  },
  {
    name: "Tram F → Elsau",
    tram: "F",
    points: [
      { latitude: 48.5812, longitude: 7.7478 },
      { latitude: 48.5762, longitude: 7.7448 },
      { latitude: 48.5715, longitude: 7.7402 },
      { latitude: 48.5686, longitude: 7.7370 },
    ],
  },
  {
    name: "Avenue Jean Jaurès",
    points: [
      { latitude: 48.5845, longitude: 7.7502 },
      { latitude: 48.5878, longitude: 7.7570 },
      { latitude: 48.5908, longitude: 7.7640 },
    ],
  },
  {
    name: "Route de la Plaine",
    points: [
      { latitude: 48.5748, longitude: 7.7690 },
      { latitude: 48.5700, longitude: 7.7660 },
      { latitude: 48.5652, longitude: 7.7650 },
    ],
  },
];
