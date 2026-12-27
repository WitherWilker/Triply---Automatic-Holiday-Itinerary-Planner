// [ADI] Custom function: pemformat teks. Dipanggil dari komponen & algoritma.

// 150000 -> "Rp150.000", 0 -> "Free"
export function formatRupiah(amount: number): string {
  if (amount === 0) {
    return 'Free';
  }
  return 'Rp' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// 570 -> "09:30" (menit sejak tengah malam -> jam:menit)
export function formatTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return String(hours).padStart(2, '0') + ':' + String(minutes).padStart(2, '0');
}

// Conditions: label sesuai rating
export function getRatingLabel(rating: number): string {
  if (rating >= 4.6) {
    return 'Top rated';
  } else if (rating >= 4.4) {
    return 'Highly rated';
  } else {
    return 'Good';
  }
}

// [UI] Tingkat akurasi GPS (meter) -> 'good' | 'fair' | 'poor'. Dipakai untuk badge di halaman Nearby.
export function getAccuracyLevel(meters: number | null): 'good' | 'fair' | 'poor' {
  if (meters === null) {
    return 'poor';
  } else if (meters <= 20) {
    return 'good';
  } else if (meters <= 100) {
    return 'fair';
  } else {
    return 'poor';
  }
}

// [NEW] 12.4 -> "12 km", 0.4 -> "< 1 km", 1250 -> "1.250 km"
export function formatDistance(km: number): string {
  if (km < 1) {
    return '< 1 km';
  }
  return Math.round(km).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' km';
}

// [NEW] Perkiraan kasar waktu tempuh. Dekat: mobil. Jauh: pesawat. Hanya estimasi.
export function estimateTravel(km: number): string {
  if (km < 25) {
    return 'Right around you';
  } else if (km <= 400) {
    const hours = Math.max(1, Math.round((km * 1.3) / 55)); // jalan berliku ~55 km/jam
    return '≈ ' + hours + (hours === 1 ? ' hour' : ' hours') + ' by car';
  } else {
    const hours = Math.round(km / 700 + 1); // terbang + proses bandara
    return '≈ ' + hours + (hours === 1 ? ' hour' : ' hours') + ' by plane';
  }
}
