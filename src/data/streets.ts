export type StreetLine = {
  name?: string;
  water?: boolean;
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
