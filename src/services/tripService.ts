// [ADI] Codelab 5: operasi ke tabel "trips" di Supabase (Postgres cloud).
// SELECT / INSERT / UPDATE / DELETE. RLS di database memastikan user hanya
// bisa melihat & mengubah trip miliknya sendiri.
import { supabase } from '../lib/supabase';
import { NewTrip, SavedTrip, TripStatus } from '../types/trip';

// Jumlah baris per halaman (pagination), supaya data 100rb+ baris tetap ringan
export const PAGE_SIZE = 50;

// SELECT: ambil trip per halaman (50 baris), terbaru dulu. offset = baris mulai.
export async function fetchTrips(offset: number = 0): Promise<{ trips: SavedTrip[]; total: number }> {
  const { data, error, count } = await supabase
    .from('trips')
    .select('*', { count: 'exact' }) // count = total semua baris milik user (setelah RLS)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false }) // urutan tetap stabil antar halaman
    .range(offset, offset + PAGE_SIZE - 1);
  if (error) {
    return Promise.reject(new Error(error.message));
  }
  return { trips: data as SavedTrip[], total: count ?? 0 };
}

// INSERT: simpan trip baru. user_id berasal dari user yang sedang login.
export async function insertTrip(userId: string, trip: NewTrip): Promise<SavedTrip> {
  const { data, error } = await supabase
    .from('trips')
    .insert([{ user_id: userId, ...trip }])
    .select()
    .single(); // kembalikan baris yang baru dibuat
  if (error) {
    return Promise.reject(new Error(error.message));
  }
  return data as SavedTrip;
}

// UPDATE: ubah status trip (planned <-> done)
export async function updateTripStatus(id: string, status: TripStatus): Promise<void> {
  const { error } = await supabase.from('trips').update({ status }).eq('id', id);
  if (error) {
    return Promise.reject(new Error(error.message));
  }
}

// DELETE: hapus trip
export async function deleteTrip(id: string): Promise<void> {
  const { error } = await supabase.from('trips').delete().eq('id', id);
  if (error) {
    return Promise.reject(new Error(error.message));
  }
}

// Cek koneksi ke cloud (Codelab 2): kalau tabel belum dibuat, tetap terhubung tapi diberi catatan
export async function checkConnection(): Promise<string> {
  const { error } = await supabase.from('trips').select('id', { count: 'exact', head: true });
  if (error) {
    return 'Connected, but: ' + error.message;
  }
  return 'Connected to Supabase!';
}
