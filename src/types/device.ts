// [ADI] Type untuk hasil pencarian kota terdekat (Modul 5).
export interface NearestCity {
  city: string; // nama kota (sama dengan destinations[].name)
  distanceKm: number; // jarak dari posisi user (km)
}
