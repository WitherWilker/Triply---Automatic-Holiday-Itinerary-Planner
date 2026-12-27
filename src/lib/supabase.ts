// [ADI] Codelab 2: satu client Supabase (singleton) untuk seluruh aplikasi.
// URL & Anon Key dibaca dari file .env (bukan ditulis langsung di kode).
import { createClient } from '@supabase/supabase-js';
import { AppState } from 'react-native';
import { getItem, removeItem, setItem } from '../services/secureStorage';

export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

// true kalau .env sudah diisi
export const isSupabaseConfigured = SUPABASE_URL !== '' && SUPABASE_ANON_KEY !== '';

// Adapter: "menyambungkan" Supabase ke SecureStore, jadi token sesi tersimpan terenkripsi
const SecureStoreAdapter = {
  getItem: (key: string) => getItem(key),
  setItem: (key: string, value: string) => setItem(key, value),
  removeItem: (key: string) => removeItem(key),
};

export const supabase = createClient(
  SUPABASE_URL || 'https://belum-diisi.supabase.co', // placeholder supaya app tidak crash kalau .env kosong
  SUPABASE_ANON_KEY || 'belum-diisi',
  {
    auth: {
      storage: SecureStoreAdapter,
      autoRefreshToken: true, // token akses diperbarui otomatis
      persistSession: true, // sesi disimpan, jadi tetap login setelah app dibuka ulang
      detectSessionInUrl: false, // di mobile tidak ada sesi lewat URL
    },
  }
);

// Hanya refresh token saat app sedang aktif (hemat baterai)
AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});
