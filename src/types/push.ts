// [ADI] Type untuk fitur push notification (Modul 6).

// Hasil pendaftaran perangkat: token (null kalau gagal) + pesan untuk ditampilkan ke user
export interface PushRegistration {
  token: string | null;
  message: string;
}

// Isi "data" yang dikirim bersama notifikasi (muatan kustom). `screen` = layar tujuan saat diketuk.
export interface NotificationData {
  screen?: string;
  tripId?: string;
}
