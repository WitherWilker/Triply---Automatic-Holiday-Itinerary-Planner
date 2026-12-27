// [ADI] Codelab 1: Brankas terenkripsi. Token disimpan lewat expo-secure-store
// (iOS Keychain / Android Keystore). JANGAN pakai AsyncStorage untuk token.
// SecureStore tidak ada di web, jadi di web kita pakai localStorage (hanya untuk testing).
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const TOKEN_KEY = 'triply_user_token';

// true kalau jalan di browser dan localStorage tersedia
const useLocalStorage = Platform.OS === 'web' && typeof localStorage !== 'undefined';

// ---------- Fungsi umum (dipakai adapter Supabase) ----------
export async function getItem(key: string): Promise<string | null> {
  if (useLocalStorage) {
    return localStorage.getItem(key);
  }
  if (Platform.OS === 'web') {
    return null; // sedang render di server (static web) -> tidak ada penyimpanan
  }
  return SecureStore.getItemAsync(key);
}

export async function setItem(key: string, value: string): Promise<void> {
  if (useLocalStorage) {
    localStorage.setItem(key, value);
    return;
  }
  if (Platform.OS === 'web') {
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

export async function removeItem(key: string): Promise<void> {
  if (useLocalStorage) {
    localStorage.removeItem(key);
    return;
  }
  if (Platform.OS === 'web') {
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

// ---------- 3 fungsi token (sesuai materi): simpan, ambil, hapus ----------
export async function saveAuthToken(token: string): Promise<void> {
  await setItem(TOKEN_KEY, token);
}

export async function getAuthToken(): Promise<string | null> {
  return getItem(TOKEN_KEY);
}

export async function deleteAuthToken(): Promise<void> {
  await removeItem(TOKEN_KEY);
}

// Teks untuk ditampilkan di UI: token disimpan di mana?
export const storageLabel = Platform.OS === 'web' ? 'Web Browser (localStorage)' : 'SecureStore (hardware encrypted)';
