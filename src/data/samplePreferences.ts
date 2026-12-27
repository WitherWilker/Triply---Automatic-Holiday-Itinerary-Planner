// [ADI] Preferensi contoh (tetap). Ubah nilainya untuk melihat itinerary berubah!
// Kota: lihat data/destinations.ts (13 kota)
// Kategori: nature, beach, city, culture, history, culinary, shopping, entertainment, sunset, cafe, adventure, family, instagrammable
import { TripPreferences } from '../types';

export const samplePreferences: TripPreferences = {
  city: 'Bali',
  days: 2,
  travelers: 2,
  categories: ['beach', 'nature'],
  placesPerDay: 3,
};
