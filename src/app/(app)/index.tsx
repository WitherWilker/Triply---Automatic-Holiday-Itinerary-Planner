// [ARIF] Halaman utama (route "/"). Modul 2: tombol pindah halaman pakai router.push().
// Modul 5: "Quick actions" (Nearby = lokasi) memakai router.push().
// Modul 4: nama user dari useAuth (tampil di hero) + tombol ke Saved trips & Profile.
// [UI] Hero lebih pendek, aksi cepat menimpa hero, daftar kota full-bleed + snap, footer dihapus.
// [UI v2] 13 kota: ada filter wilayah (chip) di atas daftar kota; cuaca digeser ke samping.
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { generateItinerary, getTotalCost } from '../../algorithms/generateItinerary';
import Chip from '../../components/Chip';
import DayCard from '../../components/DayCard';
import DestinationCard from '../../components/DestinationCard';
import FeatureCard from '../../components/FeatureCard';
import HeroSection from '../../components/HeroSection';
import QuickAction from '../../components/QuickAction';
import TripSummary from '../../components/TripSummary';
import WeatherStrip from '../../components/WeatherStrip';
import { destinations, regions } from '../../data/destinations';
import { features } from '../../data/features';
import { places } from '../../data/places';
import { samplePreferences } from '../../data/samplePreferences';
import { landing } from '../../styles/landing.styles';

export default function Index() {
  const router = useRouter();
  const { user, role } = useAuth();
  const username = user?.user_metadata?.username ?? user?.email;

  // [UI v2] Filter wilayah untuk daftar kota ('All' = semua)
  const [region, setRegion] = useState<string>('All');
  const shownDestinations = region === 'All' ? destinations : destinations.filter((d) => d.region === region);

  // Itinerary contoh dihitung dari preferensi tetap
  const plans = generateItinerary(samplePreferences, places);
  const totalPerPerson = getTotalCost(plans);

  return (
    <ScrollView style={landing.page} showsVerticalScrollIndicator={false}>
      <HeroSection username={username} />

      {/* Aksi cepat: tujuan yang paling sering dipakai (Modul 4, 5 & 6: Alerts = notifikasi) */}
      <View style={landing.quickWrap}>
        <QuickAction icon="locate" label="Nearby" onPress={() => router.push('/nearby')} />
        <QuickAction icon="bookmark" label="Saved trips" onPress={() => router.push('/trips')} />
        <QuickAction icon="notifications" label="Alerts" onPress={() => router.push('/push')} />
        <QuickAction icon="person" label="Profile" onPress={() => router.push('/profile')} />
        {role === 'admin' && <QuickAction icon="shield-checkmark" label="Admin" onPress={() => router.push('/admin')} />}
      </View>

      {/* Daftar kota memakai FlatList (horizontal), berhenti rapi di tiap kartu */}
      <View style={landing.sectionHeader}>
        <Text style={landing.sectionTitle}>Where are you going?</Text>
        <Text style={landing.sectionSubtitle}>{destinations.length} destinations across Indonesia. Tap one to start planning.</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={landing.regionRow}>
        {regions.map((r) => (
          <Chip key={r} label={r} selected={region === r} onPress={() => setRegion(r)} />
        ))}
      </ScrollView>
      {shownDestinations.length === 0 && (
        <View style={landing.emptyList}>
          <Text style={landing.emptyListText}>No destinations in this region yet.</Text>
        </View>
      )}
      <FlatList
        key={region}
        data={shownDestinations}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={294}
        decelerationRate="fast"
        contentContainerStyle={landing.listContent}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <DestinationCard destination={item} />}
      />

      <WeatherStrip />

      {/* Contoh hasil itinerary */}
      <View style={landing.section}>
        <Text style={landing.sectionTitle}>Sample itinerary</Text>
        <Text style={landing.sectionSubtitle}>This is what Triply creates for you.</Text>
        <TripSummary prefs={samplePreferences} totalPerPerson={totalPerPerson} />
        {plans.map((plan) => (
          <DayCard key={plan.day} plan={plan} />
        ))}
      </View>

      {/* Why Triply */}
      <View style={landing.section}>
        <Text style={landing.sectionTitle}>Why plan with Triply?</Text>
        <Text style={landing.sectionSubtitle}>Less planning, more traveling.</Text>
        {features.map((f) => (
          <FeatureCard key={f.id} feature={f} />
        ))}
      </View>

      <View style={landing.bottomSpace} />
    </ScrollView>
  );
}
