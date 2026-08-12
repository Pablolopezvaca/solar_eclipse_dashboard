import { EclipseLocation } from '../types';

export const ECLIPSE_LOCATIONS: EclipseLocation[] = [
  {
    id: 'a-coruna',
    name: 'A Coruña',
    region: 'Galicia',
    country: 'Spain',
    lat: 43.36,
    lng: -8.41,
    totalityDuration: '1m 16s',
    totalityTimeCEST: '20:27 CEST',
    totalityTimeUTC: '18:27 UTC',
    isTotality: true,
    maxObscuration: 1.0,
    installedPVCapacityMW: 1250,
  },
  {
    id: 'oviedo',
    name: 'Oviedo / Gijón',
    region: 'Asturias',
    country: 'Spain',
    lat: 43.36,
    lng: -5.85,
    totalityDuration: '1m 48s',
    totalityTimeCEST: '20:27 CEST',
    totalityTimeUTC: '18:27 UTC',
    isTotality: true,
    maxObscuration: 1.0,
    installedPVCapacityMW: 950,
  },
  {
    id: 'santander',
    name: 'Santander',
    region: 'Cantabria',
    country: 'Spain',
    lat: 43.46,
    lng: -3.80,
    totalityDuration: '1m 04s',
    totalityTimeCEST: '20:28 CEST',
    totalityTimeUTC: '18:28 UTC',
    isTotality: true,
    maxObscuration: 1.0,
    installedPVCapacityMW: 800,
  },
  {
    id: 'bilbao',
    name: 'Bilbao',
    region: 'Basque Country',
    country: 'Spain',
    lat: 43.26,
    lng: -2.93,
    totalityDuration: '0m 32s',
    totalityTimeCEST: '20:28 CEST',
    totalityTimeUTC: '18:28 UTC',
    isTotality: true,
    maxObscuration: 1.0,
    installedPVCapacityMW: 1100,
  },
  {
    id: 'valladolid',
    name: 'Valladolid',
    region: 'Castilla y León',
    country: 'Spain',
    lat: 41.65,
    lng: -4.72,
    totalityDuration: '1m 44s',
    totalityTimeCEST: '20:28 CEST',
    totalityTimeUTC: '18:28 UTC',
    isTotality: true,
    maxObscuration: 1.0,
    installedPVCapacityMW: 3200,
  },
  {
    id: 'zaragoza',
    name: 'Zaragoza',
    region: 'Aragón',
    country: 'Spain',
    lat: 41.65,
    lng: -0.88,
    totalityDuration: '1m 25s',
    totalityTimeCEST: '20:29 CEST',
    totalityTimeUTC: '18:29 UTC',
    isTotality: true,
    maxObscuration: 1.0,
    installedPVCapacityMW: 4100,
  },
  {
    id: 'madrid',
    name: 'Madrid',
    region: 'Community of Madrid',
    country: 'Spain',
    lat: 40.41,
    lng: -3.70,
    totalityDuration: '1m 30s (North)',
    totalityTimeCEST: '20:29 CEST',
    totalityTimeUTC: '18:29 UTC',
    isTotality: true,
    maxObscuration: 0.998,
    installedPVCapacityMW: 2800,
  },
  {
    id: 'castellon',
    name: 'Castellón de la Plana',
    region: 'Valencian Community',
    country: 'Spain',
    lat: 39.98,
    lng: -0.03,
    totalityDuration: '1m 28s',
    totalityTimeCEST: '20:30 CEST',
    totalityTimeUTC: '18:30 UTC',
    isTotality: true,
    maxObscuration: 1.0,
    installedPVCapacityMW: 2400,
  },
  {
    id: 'palma',
    name: 'Palma de Mallorca',
    region: 'Balearic Islands',
    country: 'Spain',
    lat: 39.56,
    lng: 2.65,
    totalityDuration: '1m 36s',
    totalityTimeCEST: '20:31 CEST',
    totalityTimeUTC: '18:31 UTC',
    isTotality: true,
    maxObscuration: 1.0,
    installedPVCapacityMW: 750,
  },
  {
    id: 'reykjavik',
    name: 'Reykjavík',
    region: 'Capital Region',
    country: 'Iceland',
    lat: 64.14,
    lng: -21.94,
    totalityDuration: '2m 14s',
    totalityTimeCEST: '19:48 CEST',
    totalityTimeUTC: '17:48 UTC',
    isTotality: true,
    maxObscuration: 1.0,
    installedPVCapacityMW: 120,
  }
];

// Path of Totality Polygon overlay coordinates for Spain & Southern Europe
export const ECLIPSE_PATH_POLYGON: [number, number][] = [
  // Northern boundary
  [45.0, -10.5],
  [44.2, -6.5],
  [43.8, -3.5],
  [43.0, 0.0],
  [42.0, 3.0],
  [41.0, 5.5],
  // Eastern curve
  [39.0, 5.0],
  // Southern boundary
  [38.2, 2.5],
  [39.2, -0.5],
  [40.2, -4.0],
  [40.8, -7.0],
  [42.2, -10.8],
  // Western close
  [45.0, -10.5]
];

// Path Centerline
export const ECLIPSE_CENTERLINE: [number, number][] = [
  [65.5, -24.5], // Iceland
  [64.1, -22.0],
  [52.0, -16.0], // Atlantic
  [43.5, -8.5],  // Galicia
  [42.8, -5.0],  // Leon
  [42.1, -2.5],  // Rioja/Soria
  [41.3, 0.0],   // Aragon
  [40.1, 2.2],   // Balearics
  [39.2, 3.8]
];
