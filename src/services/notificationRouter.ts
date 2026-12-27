// [ADI] Modul 6: perutean notifikasi (Notification -> Response -> Payload -> screen -> Router).
// Dipakai oleh listener di app/_layout.tsx untuk 3 kondisi: foreground, background, dan cold start.
// Muatan push berasal dari luar (tidak bisa dipercaya), jadi `screen` divalidasi dengan daftar putih.
import type { Href, useRouter } from 'expo-router';

type AppRouter = ReturnType<typeof useRouter>; // tipe router dari useRouter()

export const DEFAULT_SCREEN = '/'; // tujuan cadangan: halaman utama

// Hanya layar di grup (app) yang boleh dituju notifikasi
const ALLOWED_SCREENS = ['/', '/trips', '/nearby', '/planner', '/profile', '/push'];

// Baca `data.screen` dari muatan. Kosong / bukan teks / tidak diizinkan -> halaman utama.
export function getTargetScreen(data: Record<string, unknown> | null | undefined): string {
  const screen = data?.screen;
  if (typeof screen === 'string' && ALLOWED_SCREENS.includes(screen)) {
    return screen;
  }
  return DEFAULT_SCREEN;
}

// Arahkan user ke layar tujuan. Ke halaman utama pakai replace supaya tumpukan layar tidak menumpuk.
export function routeFromNotification(data: Record<string, unknown> | null | undefined, router: AppRouter): void {
  const target = getTargetScreen(data);
  if (target === DEFAULT_SCREEN) {
    router.replace(DEFAULT_SCREEN as Href);
  } else {
    router.push(target as Href);
  }
}
