export type StreetLine = {
  name?: string;
  water?: boolean;
  tram?: string;
  points: { latitude: number; longitude: number }[];
};

export const strasbourgStreets: StreetLine[] = [
  {
    name: "l'Ill",
    water: true,
    points: [
      { latitude: 48.5935, longitude: 7.7375 },
      { latitude: 48.5875, longitude: 7.7440 },
      { latitude: 48.5830, longitude: 7.7485 },
      { latitude: 48.5795, longitude: 7.7515 },
      { latitude: 48.5788, longitude: 7.7575 },
      { latitude: 48.5800, longitude: 7.7630 },
      { latitude: 48.5765, longitude: 7.7690 },
      { latitude: 48.5700, longitude: 7.7755 },
      { latitude: 48.5650, longitude: 7.7800 },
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
