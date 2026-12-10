/**
 * Simplified geographic continent outlines & strategic global nodes
 * for the interactive 3D intelligence and geopolitics globes.
 */

export interface GeoNode {
  id: string;
  label: string;
  region: string;
  lat: number;
  lon: number;
  highlight?: boolean;
}

export interface GeoArc {
  from: string;
  to: string;
}

export const GLOBAL_NODES: GeoNode[] = [
  { id: 'bbsr', label: 'Bhubaneswar', region: 'India', lat: 20.2961, lon: 85.8245, highlight: true },
  { id: 'delhi', label: 'New Delhi', region: 'India', lat: 28.6139, lon: 77.209, highlight: true },
  { id: 'blr', label: 'Bengaluru', region: 'India', lat: 12.9716, lon: 77.5946, highlight: true },
  { id: 'sg', label: 'Singapore', region: 'Indo-Pacific', lat: 1.3521, lon: 103.8198 },
  { id: 'tyo', label: 'Tokyo', region: 'East Asia', lat: 35.6762, lon: 139.6503 },
  { id: 'dxb', label: 'Dubai', region: 'Middle East', lat: 25.2048, lon: 55.2708 },
  { id: 'lon', label: 'London', region: 'Europe', lat: 51.5074, lon: -0.1278 },
  { id: 'par', label: 'Paris', region: 'Europe', lat: 48.8566, lon: 2.3522 },
  { id: 'iad', label: 'Washington D.C.', region: 'North America', lat: 38.9072, lon: -77.0369 },
  { id: 'sfo', label: 'San Francisco', region: 'North America', lat: 37.7749, lon: -122.4194 },
  { id: 'syd', label: 'Sydney', region: 'Oceania', lat: -33.8688, lon: 151.2093 },
  { id: 'nbo', label: 'Nairobi', region: 'East Africa', lat: -1.2921, lon: 36.8219 },
];

export const GLOBAL_ARCS: GeoArc[] = [
  { from: 'bbsr', to: 'delhi' },
  { from: 'delhi', to: 'blr' },
  { from: 'delhi', to: 'dxb' },
  { from: 'delhi', to: 'sg' },
  { from: 'delhi', to: 'par' },
  { from: 'delhi', to: 'tyo' },
  { from: 'blr', to: 'sg' },
  { from: 'blr', to: 'sfo' },
  { from: 'dxb', to: 'lon' },
  { from: 'lon', to: 'iad' },
  { from: 'sg', to: 'tyo' },
  { from: 'sg', to: 'syd' },
  { from: 'dxb', to: 'nbo' },
];

/**
 * Simplified coastline polylines ([lat, lon] pairs) so the 3D sphere renders
 * recognizable continental silhouettes and coastlines without heavy GeoJSON assets.
 */
export const CONTINENT_POLYLINES: Array<Array<[number, number]>> = [
  // North America
  [
    [60, -165], [68, -162], [70, -140], [68, -110], [62, -92], [58, -78],
    [52, -56], [44, -66], [40, -74], [32, -81], [25, -80], [29, -89],
    [26, -97], [19, -96], [16, -90], [9, -79], [8, -83], [15, -93],
    [22, -106], [32, -117], [38, -123], [48, -125], [58, -137], [60, -165],
  ],
  // South America
  [
    [11, -74], [10, -62], [5, -52], [-1, -48], [-6, -35], [-16, -39],
    [-23, -43], [-34, -53], [-42, -64], [-54, -68], [-53, -74], [-42, -74],
    [-30, -72], [-18, -71], [-6, -81], [2, -79], [11, -74],
  ],
  // Europe
  [
    [36, -9], [43, -9], [44, -2], [48, -5], [51, 2], [54, 8], [58, 6],
    [64, 10], [70, 20], [69, 32], [60, 29], [55, 20], [54, 13], [48, 17],
    [45, 13], [41, 18], [38, 16], [40, 9], [43, 5], [40, 0], [36, -5], [36, -9],
  ],
  // Africa
  [
    [35, -6], [37, 10], [32, 15], [31, 32], [22, 37], [12, 44], [11, 51],
    [2, 45], [-6, 39], [-16, 40], [-26, 33], [-34, 25], [-34, 18], [-22, 14],
    [-12, 13], [-1, 9], [5, 5], [5, -7], [14, -17], [24, -16], [35, -6],
  ],
  // Asia + India + SE Asia
  [
    [41, 29], [42, 41], [38, 48], [27, 56], [25, 62], [23, 68], [20, 72],
    [15, 74], [8, 77], [13, 80], [19, 85], [22, 90], [16, 97], [8, 98],
    [2, 103], [10, 106], [20, 107], [23, 117], [31, 122], [38, 121], [40, 129],
    [44, 135], [54, 140], [62, 165], [66, 178], [71, 140], [73, 105], [70, 65],
    [67, 45], [56, 38], [46, 38], [41, 29],
  ],
  // Australia
  [
    [-12, 131], [-12, 136], [-15, 141], [-11, 142], [-19, 147], [-28, 153],
    [-37, 150], [-38, 141], [-34, 135], [-33, 122], [-22, 114], [-15, 124], [-12, 131],
  ],
  // Japan outline
  [
    [31, 130], [34, 136], [38, 141], [43, 145], [44, 141], [37, 137], [33, 130], [31, 130],
  ],
  // UK outline
  [
    [50, -5], [54, -3], [58, -5], [58, -2], [53, 0], [51, 1], [50, -5],
  ],
  // Sri Lanka
  [
    [9.6, 80.0], [8.5, 81.2], [6.0, 80.7], [6.8, 79.8], [9.6, 80.0],
  ],
];

export function latLonToVector3Tuple(
  lat: number,
  lon: number,
  radius = 1
): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}
