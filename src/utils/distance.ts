// [ADI] Custom function (Modul 5): hitung jarak dua titik GPS & cari kota tujuan terdekat.
// [NEW] findNearestCities: mengembalikan N kota terdekat (default 3), sudah terurut.
import { cityCoordinates } from '../data/cityCoordinates';
import { NearestCity } from '../types/device';

// Rumus Haversine: jarak (km) antara dua koordinat di permukaan bumi
export function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const earthRadius = 6371; // km
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Loop semua kota, simpan yang jaraknya paling kecil
export function findNearestCity(latitude: number, longitude: number): NearestCity {
  let nearest: NearestCity = { city: cityCoordinates[0].city, distanceKm: Infinity };

  for (const c of cityCoordinates) {
    const distance = getDistanceKm(latitude, longitude, c.latitude, c.longitude);
    if (distance < nearest.distanceKm) {
      nearest = { city: c.city, distanceKm: distance };
    }
  }

  return nearest;
}

// [NEW] Hitung jarak ke SEMUA kota, urutkan dari yang terdekat, ambil `limit` teratas.
export function findNearestCities(latitude: number, longitude: number, limit: number = 3): NearestCity[] {
  const all: NearestCity[] = [];

  for (const c of cityCoordinates) {
    all.push({ city: c.city, distanceKm: getDistanceKm(latitude, longitude, c.latitude, c.longitude) });
  }

  // sort() dengan callback pembanding: jarak terkecil lebih dulu
  all.sort((a, b) => a.distanceKm - b.distanceKm);

  return all.slice(0, limit);
}
