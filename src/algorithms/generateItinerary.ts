// [ADI] Inti aplikasi: preferensi -> itinerary.
// Langkah: (1) filter kota & kategori, (2) urutkan rating, (3) [NEW] pilih tempat sesuai budget,
// (4) bagi rata ke setiap hari (mendukung trip panjang 5+ hari).
import { DayPlan, Place, Stop, TripPreferences } from '../types';
import { formatTime } from '../utils/format';

const START_TIME = 9 * 60; // mulai 09:00
const TRAVEL_TIME = 30; // jeda perjalanan antar tempat (menit)

// [NEW] Estimasi makan + transport lokal per orang per hari (Rp). Ubah angka ini kalau mau lebih akurat.
// Hotel & tiket pesawat TIDAK dihitung.
export const DAILY_LIVING_PER_PERSON = 150000;

export function generateItinerary(prefs: TripPreferences, allPlaces: Place[]): DayPlan[] {
  // 1. FILTER: tempat di kota ini, pisahkan yang cocok kategori dan yang tidak
  const matched: Place[] = [];
  const others: Place[] = [];
  for (let i = 0; i < allPlaces.length; i++) {
    const place = allPlaces[i];
    if (place.city !== prefs.city) {
      continue; // lewati kota lain
    }
    const isMatch = place.categories.some((c) => prefs.categories.includes(c));
    if (isMatch) {
      matched.push(place);
    } else {
      others.push(place);
    }
  }

  // 2. URUTKAN: rating tertinggi dulu
  matched.sort((a, b) => b.rating - a.rating);
  others.sort((a, b) => b.rating - a.rating);

  // 3. [NEW] BUDGET: sisa uang per orang untuk tiket = (budget / traveler) - estimasi makan & transport
  let ticketLimit = Infinity;
  if (prefs.budget !== undefined && prefs.budget > 0) {
    ticketLimit = Math.max(0, prefs.budget / prefs.travelers - prefs.days * DAILY_LIVING_PER_PERSON);
  }

  // Pilih tempat (rating tertinggi dulu) selama masih muat di budget. Tempat gratis selalu muat.
  const needed = prefs.days * prefs.placesPerDay;
  const pool: Place[] = [];
  const extraIds = new Set<string>();
  let spent = 0;
  const pick = (list: Place[], isExtra: boolean) => {
    for (const place of list) {
      if (pool.length >= needed) {
        break;
      }
      if (spent + place.cost <= ticketLimit) {
        pool.push(place);
        spent = spent + place.cost;
        if (isExtra) {
          extraIds.add(place.id);
        }
      }
    }
  };
  pick(matched, false);
  pick(others, true); // trip panjang: kategori pilihan habis -> lengkapi dengan tempat lain di kota yang sama

  // 4. BAGI RATA KE HARI: contoh 10 tempat / 8 hari -> 2 hari berisi 2 tempat, 6 hari berisi 1 tempat
  const plans: DayPlan[] = [];
  const base = Math.floor(pool.length / prefs.days);
  const remainder = pool.length % prefs.days;
  let nextIndex = 0;
  for (let day = 1; day <= prefs.days; day++) {
    const count = base + (day <= remainder ? 1 : 0);
    const stops: Stop[] = [];
    let time = START_TIME;

    for (let n = 0; n < count; n++) {
      const place = pool[nextIndex];
      stops.push({ time: formatTime(time), place: place, extra: extraIds.has(place.id) });
      time = time + place.duration + TRAVEL_TIME;
      nextIndex++;
    }

    plans.push({ day: day, stops: stops });
  }

  return plans;
}

// Total biaya tiket per orang: loop di dalam loop
export function getTotalCost(plans: DayPlan[]): number {
  let total = 0;
  for (const plan of plans) {
    for (const stop of plan.stops) {
      total = total + stop.place.cost;
    }
  }
  return total;
}

// [NEW] Laporan budget untuk seluruh traveler
export type BudgetStatus = 'ok' | 'tight' | 'over';
export interface BudgetReport {
  budget: number;
  tickets: number; // tiket semua traveler
  living: number; // estimasi makan + transport semua traveler
  total: number;
  remaining: number; // negatif = melebihi budget
  status: BudgetStatus;
}

export function getBudgetReport(ticketsPerPerson: number, prefs: TripPreferences): BudgetReport | null {
  if (prefs.budget === undefined || prefs.budget <= 0) {
    return null;
  }
  const tickets = ticketsPerPerson * prefs.travelers;
  const living = DAILY_LIVING_PER_PERSON * prefs.days * prefs.travelers;
  const total = tickets + living;
  const remaining = prefs.budget - total;
  let status: BudgetStatus = 'ok';
  if (remaining < 0) {
    status = 'over';
  } else if (remaining < prefs.budget * 0.1) {
    status = 'tight';
  }
  return { budget: prefs.budget, tickets, living, total, remaining, status };
}
