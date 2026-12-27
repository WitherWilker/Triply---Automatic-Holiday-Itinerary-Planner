// [NEW] Pengingat trip (notifikasi lokal, expo-notifications).
// Aturan: pengingat dikirim H-3 pukul 09:00 dari TANGGAL BERANGKAT yang dipilih user di planner.
//  - Kalau waktu H-3 masih di depan  -> dijadwalkan tepat di waktu itu.
//  - Kalau H-3 sudah lewat tapi trip belum mulai (mis. user menyimpan H-1) -> kirim pengingat singkat sekarang.
//  - Kalau tanggal sudah lewat       -> tidak ada notifikasi.
// Identifier notifikasi = id trip, jadi bisa dibatalkan saat trip dihapus / ditandai selesai.
// expo-notifications dimuat lewat require di dalam try/catch (dependency opsional), jadi:
//  - kalau paket belum di-install, app TIDAK crash (hanya tanpa pengingat);
//  - di web notifikasi memang tidak didukung -> pengingat dilewati.
// Untuk HP: npx expo install expo-notifications
import { Platform } from 'react-native';
import { addDays, daysUntil, formatDateLong, parseISODate } from '../utils/date';

export const REMINDER_DAYS_BEFORE = 3;
export const REMINDER_HOUR = 9; // pukul 09:00 waktu lokal
const CHANNEL_ID = 'trip-reminders';

export type ReminderStatus = 'scheduled' | 'soon' | 'past' | 'no-permission' | 'unsupported' | 'error';
export interface ReminderResult {
  status: ReminderStatus;
  when?: Date;
}

// Muat paket hanya di HP (bukan web) dan hanya kalau sudah ter-install. null = tidak tersedia.
function loadNotifications(): any {
  if (Platform.OS === 'web') {
    return null;
  }
  try {
    return require('expo-notifications');
  } catch (e) {
    return null;
  }
}

// Cara notifikasi tampil saat aplikasi sedang terbuka (dipanggil sekali dari _layout.tsx)
export function setupNotifications(): void {
  const Notifications = loadNotifications();
  if (!Notifications) {
    return;
  }
  Notifications.setNotificationHandler({
    handleNotification: async () =>
      ({ shouldShowAlert: true, shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
  });
}

// Minta izin (Android 13+ / iOS) + buat channel Android. true = boleh kirim notifikasi.
async function ensurePermission(Notifications: any): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Trip reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.status === 'granted') {
    return true;
  }
  const asked = await Notifications.requestPermissionsAsync();
  return asked.status === 'granted';
}

// SDK baru: { type: 'date', date }. SDK lama: cukup Date. Dua-duanya didukung.
function dateTrigger(Notifications: any, date: Date): any {
  const dateType = Notifications.SchedulableTriggerInputTypes?.DATE;
  return dateType ? { type: dateType, date, channelId: CHANNEL_ID } : date;
}

// Waktu pengingat: tanggal berangkat dikurangi 3 hari, pukul 09:00
export function getReminderTime(startDate: string): Date {
  const date = parseISODate(addDays(startDate, -REMINDER_DAYS_BEFORE));
  date.setHours(REMINDER_HOUR, 0, 0, 0);
  return date;
}

export async function scheduleTripReminder(tripId: string, city: string, startDate: string): Promise<ReminderResult> {
  const Notifications = loadNotifications();
  if (!Notifications) {
    return { status: 'unsupported' };
  }
  try {
    const daysLeft = daysUntil(startDate);
    if (daysLeft < 0) {
      return { status: 'past' };
    }
    if (!(await ensurePermission(Notifications))) {
      return { status: 'no-permission' };
    }

    const reminderTime = getReminderTime(startDate);
    const isFuture = reminderTime.getTime() > Date.now() + 60000;
    const when = isFuture ? reminderTime : new Date(Date.now() + 5000);

    // Teks mengikuti sisa hari SAAT notifikasi dikirim
    const daysAtSend = isFuture ? REMINDER_DAYS_BEFORE : daysLeft;
    const body =
      daysAtSend === 0
        ? 'Your trip to ' + city + ' starts today. Have a great trip!'
        : 'Your trip to ' + city + ' starts in ' + daysAtSend + (daysAtSend === 1 ? ' day' : ' days') + ' (' + formatDateLong(startDate) + '). Time to pack!';

    await Notifications.cancelScheduledNotificationAsync(tripId); // ganti jadwal lama (kalau ada)
    await Notifications.scheduleNotificationAsync({
      identifier: tripId,
      content: { title: 'Trip reminder: ' + city, body, data: { tripId, screen: '/trips' } }, // [M6] ketuk -> buka Saved trips
      trigger: dateTrigger(Notifications, when),
    });
    return { status: isFuture ? 'scheduled' : 'soon', when };
  } catch (e) {
    return { status: 'error' };
  }
}

export async function cancelTripReminder(tripId: string): Promise<void> {
  const Notifications = loadNotifications();
  if (!Notifications) {
    return;
  }
  try {
    await Notifications.cancelScheduledNotificationAsync(tripId);
  } catch (e) {
    // tidak ada jadwal -> abaikan
  }
}

// Kalimat untuk user (ditampilkan di halaman hasil)
export function describeReminder(result: ReminderResult): string {
  if (result.status === 'scheduled' && result.when) {
    return 'Reminder set for ' + formatDateLong(toDateText(result.when)) + ', ' + String(REMINDER_HOUR).padStart(2, '0') + ':00.';
  } else if (result.status === 'soon') {
    return 'Your trip is less than 3 days away, so we sent a reminder right now.';
  } else if (result.status === 'no-permission') {
    return 'Notifications are off, so no reminder was set. Enable them in your phone settings.';
  } else if (result.status === 'unsupported') {
    return 'Reminders only work in the mobile app (not in the browser).';
  } else if (result.status === 'past') {
    return 'That date has already passed, so no reminder was set.';
  }
  return 'Could not set the reminder.';
}

function toDateText(d: Date): string {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

// [M6] Uji cepat pemberitahuan terjadwal: muncul beberapa detik lagi. Return id (untuk dibatalkan) atau null.
export async function scheduleTestReminder(seconds: number): Promise<string | null> {
  const Notifications = loadNotifications();
  if (!Notifications) {
    return null;
  }
  try {
    if (!(await ensurePermission(Notifications))) {
      return null;
    }
    const intervalType = Notifications.SchedulableTriggerInputTypes?.TIME_INTERVAL;
    const trigger = intervalType ? { type: intervalType, seconds, channelId: CHANNEL_ID } : { seconds };
    // scheduleNotificationAsync mengembalikan id; simpan id ini kalau mau dibatalkan nanti
    return await Notifications.scheduleNotificationAsync({
      content: { title: 'Triply test reminder', body: 'This was scheduled ' + seconds + ' seconds ago.', data: { screen: '/trips' } },
      trigger,
    });
  } catch (e) {
    return null;
  }
}

// [M6] Jumlah pengingat yang sedang menunggu (pengingat H-3 semua trip + uji coba)
export async function countScheduledReminders(): Promise<number> {
  const Notifications = loadNotifications();
  if (!Notifications) {
    return 0;
  }
  try {
    const list = await Notifications.getAllScheduledNotificationsAsync();
    return list.length;
  } catch (e) {
    return 0;
  }
}
