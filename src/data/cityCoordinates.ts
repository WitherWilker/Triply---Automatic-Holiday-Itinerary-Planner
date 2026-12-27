// [ADI] Array of objects: koordinat tiap kota. `city` harus sama dengan destinations[].name
import { Coordinates } from '../types/weather';

export const cityCoordinates: Coordinates[] = [
  { city: 'Yogyakarta', latitude: -7.7956, longitude: 110.3695 },
  { city: 'Bali', latitude: -8.6705, longitude: 115.2126 }, // Denpasar
  { city: 'Malang', latitude: -7.9666, longitude: 112.6326 },
  { city: 'Jakarta', latitude: -6.2088, longitude: 106.8456 },
  { city: 'Bandung', latitude: -6.9175, longitude: 107.6191 },
  { city: 'Semarang', latitude: -6.9667, longitude: 110.4167 },
  { city: 'Surabaya', latitude: -7.2575, longitude: 112.7521 },
  { city: 'Solo', latitude: -7.5755, longitude: 110.8243 },
  { city: 'Lombok', latitude: -8.5833, longitude: 116.1167 }, // Mataram
  { city: 'Labuan Bajo', latitude: -8.4967, longitude: 119.8877 },
  { city: 'Medan', latitude: 3.5952, longitude: 98.6722 },
  { city: 'Makassar', latitude: -5.1477, longitude: 119.4327 },
  { city: 'Manado', latitude: 1.4748, longitude: 124.8421 },
];
