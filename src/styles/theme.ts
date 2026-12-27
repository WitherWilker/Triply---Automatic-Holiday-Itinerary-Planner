// [ADI] Warna bersama. Mau ganti warna aplikasi? Ubah di sini saja.
// [UI] Ditambah: accentDark (kontras teks putih lebih baik), spacing, radius, shadow.
// [UI v2] Latar lebih hangat, sudut lebih bulat, bayangan lebih lembut, warna `tealSoft` untuk pilihan aktif.
export const colors = {
  ink: '#10222B',
  deep: '#0F4C5C',
  accent: '#F26B3A', // untuk ikon & aksen
  accentDark: '#C2410C', // untuk latar tombol (teks putih terbaca jelas, kontras ~5:1)
  accentSoft: '#FDE6DC',
  bg: '#FBF7F1',
  tealSoft: '#E3F0F1',
  card: '#FFFFFF',
  line: '#E4E1DA',
  muted: '#6B7780',
  white: '#FFFFFF',
  success: '#1F8A5B',
  warning: '#B7791F',
  danger: '#C2410C',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 22, xxl: 32 };

export const radius = { sm: 12, md: 18, lg: 24, pill: 999 };

// Bayangan lembut untuk kartu (iOS: shadow*, Android: elevation)
export const shadow = {
  card: {
    shadowColor: '#10222B',
    shadowOpacity: 0.07,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  bar: {
    shadowColor: '#10222B',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 10,
  },
};