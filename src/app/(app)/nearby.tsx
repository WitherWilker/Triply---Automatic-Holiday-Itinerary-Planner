// [ADI] Halaman "Nearby destination" (route "/nearby"). Modul 5: expo-location.
// Alur: tekan tombol -> minta izin -> cek status -> ambil lokasi -> simpan ke state -> tampilkan.
// [UI] Tampilan diperbarui: empty state, loading bertulisan, peringatan + tombol Open Settings,
// badge akurasi, kartu kota terdekat bergambar. Logika getLocation() tetap sama.
// [NEW] Sekarang menampilkan 3 REKOMENDASI kota terdekat (findNearestCities), bukan hanya 1:
// #1 kartu besar, #2 dan #3 baris ringkas. Ada perkiraan waktu tempuh & detail lokasi yang bisa dibuka.
/*
=========================================
TABLE OF CONTENTS
1.1 IMPORTS SECTION
1.2 EXPORT DEFAULT FUNCTION
    2.1 STATE SECTION
    2.2 FUNCTION SECTION
    2.3 MAIN RENDER SECTION
        3.1 GET LOCATION BUTTON
        3.2 TOP 3 NEAREST DESTINATIONS (IF ANY)
        3.3 LOCATION DETAILS (IF ANY)
=========================================
*/

// 1.1 IMPORTS SECTION
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Linking, Pressable, ScrollView, Text, View } from 'react-native';
import CityImage from '../../components/CityImage';
import CityRow from '../../components/CityRow';
import FadeIn from '../../components/FadeIn';
import InfoRow from '../../components/InfoRow';
import PrimaryButton from '../../components/PrimaryButton';
import Scrim from '../../components/Scrim';
import { destinations } from '../../data/destinations';
import { NearestCity } from '../../types/device';
import { findNearestCities } from '../../utils/distance';
import { estimateTravel, formatDistance, getAccuracyLevel } from '../../utils/format';
import { device } from '../../styles/device.styles';
import { colors } from '../../styles/theme';

// [UI] Teks & warna badge akurasi
const accuracyBadge = {
  good: { text: 'High accuracy', color: colors.success },
  fair: { text: 'Medium accuracy', color: colors.warning },
  poor: { text: 'Low accuracy', color: colors.danger },
};

// Kalau kota terdekat lebih jauh dari ini, kemungkinan user di luar negeri / emulator
const FAR_AWAY_KM = 1500;

// 1.2 EXPORT DEFAULT FUNCTION
export default function NearbyScreen() {
  const router = useRouter();

  // 2.1 STATE SECTION
  // null = lokasi belum diambil
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [nearestList, setNearestList] = useState<NearestCity[]>([]); // 3 kota terdekat, terurut
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [denied, setDenied] = useState<boolean>(false); // true = izin ditolak (untuk menampilkan tombol Open Settings)
  const [showDetails, setShowDetails] = useState<boolean>(false); // buka/tutup detail koordinat

  // 2.2 FUNCTION SECTION
  async function getLocation() {
    if (loading) {
      return; // cegah klik ganda
    }
    setLoading(true);
    setMessage('');
    setDenied(false);

    try {
      // 1. minta izin lokasi (hasilnya object, kita ambil properti status)
      const { status } = await Location.requestForegroundPermissionsAsync();

      // 2. kalau tidak "granted", berhenti dan beri tahu user (app tidak crash)
      if (status !== 'granted') {
        setMessage('Location permission denied. Allow it in your phone settings.');
        setDenied(true);
        setLoading(false);
        return;
      }

      // 3. ambil lokasi perangkat, simpan ke state
      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);

      // 4. cari 3 kota tujuan terdekat dari koordinat tadi
      setNearestList(findNearestCities(currentLocation.coords.latitude, currentLocation.coords.longitude, 3));
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); // getar singkat tanda berhasil
    } catch (e) {
      setMessage('Could not get your location. Is GPS turned on?');
    }

    setLoading(false);
  }

  const goPlan = (city: string) => router.push({ pathname: '/planner', params: { city } });

  // [UI] Nilai turunan untuk tampilan saja (tidak mengubah logika di atas)
  const best = nearestList.length > 0 ? nearestList[0] : null;
  const bestDestination = best ? destinations.find((d) => d.name === best.city) : undefined;
  const others = nearestList.slice(1); // peringkat 2 dan 3
  const level = location ? accuracyBadge[getAccuracyLevel(location.coords.accuracy)] : null;
  const isFarAway = best !== null && best.distanceKm > FAR_AWAY_KM;

  // 2.3 MAIN RENDER SECTION
  return (
    <ScrollView style={device.page} contentContainerStyle={device.content} showsVerticalScrollIndicator={false}>
      <Text style={device.title}>Near you</Text>
      <Text style={device.subtitle}>We will pick the 3 Triply destinations closest to where you are.</Text>

      {/* 3.1 GET LOCATION BUTTON: saat loading diganti spinner */}
      {loading ? (
        <View style={device.loadingBox}>
          <ActivityIndicator size="large" color={colors.accent} />
          <Text style={device.loadingText}>Finding your location…</Text>
        </View>
      ) : (
        <PrimaryButton label={location ? 'Update my location' : 'Find destinations near me'} icon="locate" onPress={getLocation} />
      )}

      {/* [UI] Empty state: sebelum lokasi pernah diambil */}
      {!location && !loading && message === '' && (
        <View style={device.empty}>
          <View style={device.emptyIcon}>
            <Ionicons name="navigate-circle" size={56} color={colors.accentDark} />
          </View>
          <Text style={device.emptyTitle}>Where are you now?</Text>
          <Text style={device.emptyText}>Tap the button above. Your location is only used to measure the distance to each destination.</Text>
        </View>
      )}

      {/* [UI] Peringatan: izin ditolak atau GPS bermasalah */}
      {message !== '' && (
        <View style={device.alert}>
          <View style={device.alertRow}>
            <Ionicons name="warning" size={20} color={colors.danger} style={device.alertIcon} />
            <Text style={device.error}>{message}</Text>
          </View>
          {denied && <PrimaryButton label="Open Settings" icon="settings" variant="outline" onPress={() => Linking.openSettings()} />}
        </View>
      )}

      {/* 3.2 TOP 3 NEAREST DESTINATIONS (IF ANY) */}
      {best && (
        <View>
          {isFarAway && (
            <FadeIn>
              <View style={device.notice}>
                <Ionicons name="information-circle" size={20} color={colors.deep} style={device.alertIcon} />
                <Text style={device.noticeText}>
                  You seem to be far from our destinations ({formatDistance(best.distanceKm)} to the closest). Distances below are straight-line, and the travel times are rough estimates.
                </Text>
              </View>
            </FadeIn>
          )}

          <Text style={device.sectionLabel}>YOUR TOP 3 NEARBY PICKS</Text>

          {/* #1: kartu besar */}
          <FadeIn>
            {/* Catatan: kartu = View biasa. Pressable di dalam Pressable menghasilkan <button> bersarang di web (error). */}
            <View style={device.nearestCard}>
              <View style={device.nearestInner}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={'Closest destination: ' + best.city + '. Plan a trip'}
                  onPress={() => goPlan(best.city)}
                >
                <CityImage uri={bestDestination?.image ?? ''} tint={bestDestination?.tint ?? colors.deep} style={device.nearestImage}>
                  <Scrim />
                  <View style={device.bestPill}>
                    <Ionicons name="trophy" size={12} color={colors.accentDark} />
                    <Text style={device.bestPillText}>CLOSEST TO YOU</Text>
                  </View>
                  <Text style={device.nearestName}>{best.city}</Text>
                  <Text style={device.nearestSub}>
                    {formatDistance(best.distanceKm)} · {estimateTravel(best.distanceKm)}
                  </Text>
                </CityImage>
                </Pressable>
                <View style={device.nearestBody}>
                  {bestDestination && <Text style={device.nearestDesc}>{bestDestination.description}</Text>}
                  <PrimaryButton label={'Plan a trip to ' + best.city} icon="arrow-forward" onPress={() => goPlan(best.city)} />
                </View>
              </View>
            </View>
          </FadeIn>

          {/* #2 dan #3: baris ringkas, muncul bergantian */}
          {others.map((item, i) => (
            <FadeIn key={item.city} delay={120 * (i + 1)}>
              <CityRow
                rank={i + 2}
                item={item}
                destination={destinations.find((d) => d.name === item.city)}
                onPress={() => goPlan(item.city)}
              />
            </FadeIn>
          ))}
        </View>
      )}

      {/* 3.3 LOCATION DETAILS (IF ANY): conditional rendering, location masih null di awal */}
      {location && (
        <View style={device.card}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={showDetails ? 'Hide location details' : 'Show location details'}
            accessibilityState={{ expanded: showDetails }}
            onPress={() => setShowDetails(!showDetails)}
            style={device.detailsToggle}
          >
            <Text style={device.detailsToggleText}>Location details</Text>
            <View style={device.detailsRight}>
              {level && (
                <View style={[device.badge, { backgroundColor: level.color + '22' }]}>
                  <Text style={[device.badgeText, { color: level.color }]}>{level.text}</Text>
                </View>
              )}
              <Ionicons name={showDetails ? 'chevron-up' : 'chevron-down'} size={20} color={colors.muted} />
            </View>
          </Pressable>

          {showDetails && (
            <View style={device.detailsBody}>
              <InfoRow label="Latitude" value={String(location.coords.latitude)} />
              <InfoRow label="Longitude" value={String(location.coords.longitude)} />
              <InfoRow label="Accuracy" value={Math.round(location.coords.accuracy ?? 0) + ' meter'} />
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}
