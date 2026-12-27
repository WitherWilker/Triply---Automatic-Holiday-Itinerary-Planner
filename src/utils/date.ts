// [NEW] Custom function: tanggal trip. Semua tanggal disimpan sebagai teks "YYYY-MM-DD"
// (waktu lokal perangkat), supaya tidak bergeser sehari karena zona waktu.

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const monthName = (monthIndex: number): string => MONTHS[monthIndex];

// Date -> "2026-12-07"
export function toISODate(date: Date): string {
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}

// "2026-12-07" -> Date (jam 00:00 waktu lokal)
export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function todayISO(): string {
  return toISODate(new Date());
}

// Tambah n hari ke tanggal "YYYY-MM-DD"
export function addDays(iso: string, n: number): string {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + n);
  return toISODate(date);
}

// Berapa hari lagi dari HARI INI: 0 = hari ini, 3 = tiga hari lagi, negatif = sudah lewat
export function daysUntil(iso: string): number {
  const ms = parseISODate(iso).getTime() - parseISODate(todayISO()).getTime();
  return Math.round(ms / 86400000);
}

// "2026-12-07" -> "Mon, 7 December 2026"
export function formatDateLong(iso: string): string {
  const d = parseISODate(iso);
  return DAY_NAMES[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
}

// "7 Dec" (pendek)
export function formatDateShort(iso: string): string {
  const d = parseISODate(iso);
  return d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3);
}

// Rentang trip: 1 hari -> "7 Dec 2026", lebih -> "7 Dec - 9 Dec 2026"
export function formatDateRange(startIso: string, days: number): string {
  if (days <= 1) {
    return formatDateShort(startIso) + ' ' + parseISODate(startIso).getFullYear();
  }
  const end = addDays(startIso, days - 1);
  return formatDateShort(startIso) + ' - ' + formatDateShort(end) + ' ' + parseISODate(end).getFullYear();
}

// Label hitung mundur untuk kartu trip
export function countdownLabel(iso: string): string {
  const n = daysUntil(iso);
  if (n < 0) {
    return 'Trip date passed';
  } else if (n === 0) {
    return 'Starts today';
  } else if (n === 1) {
    return 'Starts tomorrow';
  }
  return 'Starts in ' + n + ' days';
}
