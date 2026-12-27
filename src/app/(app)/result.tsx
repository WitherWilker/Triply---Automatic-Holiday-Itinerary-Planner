// [ADI] Halaman hasil (route "/result"): membaca params, lalu membuat itinerary.
// Modul 2: useState menyimpan hasil, useEffect menghitung itinerary saat halaman dibuka,
// router.back() & router.replace() untuk navigasi.
// Modul 4: tombol "Save this trip" -> INSERT ke tabel trips (Supabase), user_id dari useAuth().
// [UI] Aksi (Home / Edit / Save) dipindah ke bar bawah yang menempel; pesan simpan tampil di bar itu.
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { generateItinerary, getTotalCost } from '../../algorithms/generateItinerary';
import BottomBar from '../../components/BottomBar';
import DayCard from '../../components/DayCard';
import IconButton from '../../components/IconButton';
import PrimaryButton from '../../components/PrimaryButton';
import TripSummary from '../../components/TripSummary';
import WeatherCard from '../../components/WeatherCard';
import { useAuth } from '../../context/AuthContext';
import { places } from '../../data/places';
import { describeReminder, scheduleTripReminder } from '../../services/notificationService';
import { insertTrip } from '../../services/tripService';
import { planner } from '../../styles/planner.styles';
import { DayPlan, TripPreferences } from '../../types';

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ city?: string; days?: string; travelers?: string; categories?: string; startDate?: string; budget?: string }>();

  // useState: hasil itinerary & preferensi disimpan di state
  const [prefs, setPrefs] = useState<TripPreferences | null>(null);
  const [plans, setPlans] = useState<DayPlan[]>([]);

  // useEffect: dijalankan saat halaman dibuka (dan kalau params berubah)
  useEffect(() => {
    const newPrefs: TripPreferences = {
      city: params.city ?? 'Bali',
      days: Number(params.days ?? 2), // params berupa string -> ubah ke angka
      travelers: Number(params.travelers ?? 2),
      categories: params.categories ? params.categories.split(',') : [],
      placesPerDay: 3,
      startDate: params.startDate || undefined,
      budget: params.budget ? Number(params.budget) : undefined, // [NEW] kosong = tanpa batas
    };
    setPrefs(newPrefs);
    setPlans(generateItinerary(newPrefs, places));
  }, [params.city, params.days, params.travelers, params.categories, params.startDate, params.budget]);

  // Modul 4: simpan trip ke database cloud
  const { user } = useAuth();
  const [saving, setSaving] = useState<boolean>(false);
  const [saved, setSaved] = useState<boolean>(false);
  const [saveMessage, setSaveMessage] = useState<string>('');

  const handleSave = async () => {
    if (saving || saved || !user || prefs === null || !prefs.startDate) {
      return; // cegah klik ganda
    }
    setSaving(true);
    setSaveMessage('');
    try {
      const newTrip = await insertTrip(user.id, {
        city: prefs.city,
        days: prefs.days,
        travelers: prefs.travelers,
        categories: prefs.categories,
        total_per_person: getTotalCost(plans),
        start_date: prefs.startDate,
      });
      setSaved(true);
      // [NEW] Jadwalkan pengingat H-3 dari tanggal berangkat. Gagal notifikasi tidak membatalkan simpan.
      const reminder = await scheduleTripReminder(newTrip.id, prefs.city, prefs.startDate);
      setSaveMessage('Trip saved! ' + describeReminder(reminder));
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); // Modul 5: getar tanda berhasil
    } catch (e) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); // getar tanda gagal
      setSaveMessage('Failed to save: ' + (e instanceof Error ? e.message : 'unknown error'));
    }
    setSaving(false);
  };

  if (prefs === null) {
    return null; // belum selesai dihitung
  }

  return (
    <View style={planner.page}>
      <ScrollView style={planner.page} contentContainerStyle={planner.content}>
        <TripSummary prefs={prefs} totalPerPerson={getTotalCost(plans)} />

        <WeatherCard city={prefs.city} />

        {plans.map((plan) => (
          <DayCard key={plan.day} plan={plan} />
        ))}
      </ScrollView>

      {/* [UI] Bar bawah: selalu terlihat, tidak perlu scroll sampai paling bawah */}
      <BottomBar>
        {saveMessage !== '' && <Text style={saved ? planner.success : planner.error}>{saveMessage}</Text>}
        <View style={planner.barRow}>
          <IconButton icon="home" label="Back to home" onPress={() => router.replace('/')} />
          <View style={planner.barFlex1}>
            <PrimaryButton label="Edit" variant="outline" compact onPress={() => router.back()} />
          </View>
          <View style={planner.barFlex2}>
            <PrimaryButton
              label={saving ? 'Saving...' : saved ? 'Saved ✓' : 'Save trip'}
              icon="bookmark"
              compact
              onPress={handleSave}
            />
          </View>
        </View>
      </BottomBar>
    </View>
  );
}
