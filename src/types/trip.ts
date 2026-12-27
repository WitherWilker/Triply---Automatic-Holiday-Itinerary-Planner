// [ADI] Bentuk satu baris di tabel "trips" (Supabase). Nama field = nama kolom.
export type TripStatus = 'planned' | 'done';

export interface SavedTrip {
  id: string;
  user_id: string;
  city: string;
  days: number;
  travelers: number;
  categories: string[];
  total_per_person: number;
  start_date: string | null; // tanggal berangkat "YYYY-MM-DD" (trip lama = null)
  status: TripStatus;
  created_at: string;
}

// Data yang dikirim saat INSERT (id, status, created_at diisi otomatis oleh database)
export interface NewTrip {
  city: string;
  days: number;
  travelers: number;
  categories: string[];
  total_per_person: number;
  start_date: string;
}
