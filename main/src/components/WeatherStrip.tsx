// [ARIF] Deretan cuaca semua kota di halaman utama.
// Promise.all = fungsi async bawaan: jalankan semua permintaan SEKALIGUS, lalu tunggu semuanya selesai.
// [UI] Saat loading tampil kerangka (skeleton); saat gagal tampil pesan ramah + ikon.
// [UI v2] 13 kota tidak muat sebaris -> daftar digeser ke samping. Kartu bisa ditekan -> planner.
// Tiap permintaan diberi .catch sendiri: kalau 1 kota gagal, kota lain tetap tampil.
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { destinations } from '../data/destinations';
import { fetchWeather } from '../services/weatherApi';
import { landing } from '../styles/landing.styles';
import { colors } from '../styles/theme';
import { strip } from '../styles/weatherStrip.styles';
import { Weather } from '../types/weather';
import { getWeatherIcon } from '../utils/weather';

export default function WeatherStrip() {
  const router = useRouter();
  const [list, setList] = useState<Weather[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // useEffect dengan [] : jalan sekali saat halaman utama muncul
  useEffect(() => {
    // array berisi 13 Promise; yang gagal diubah jadi null supaya Promise.all tidak ikut gagal
    const requests = destinations.map((d) => fetchWeather(d.name).catch(() => null));

    Promise.all(requests)
      .then((results) => setList(results.filter((w): w is Weather => w !== null)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <View>
      <View style={landing.sectionHeader}>
        <Text style={landing.sectionTitle}>Weather right now</Text>
        <Text style={landing.sectionSubtitle}>Check the weather before you pick a destination.</Text>
      </View>

      {loading && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={strip.row}>
          {destinations.map((d) => (
            <View key={d.id} style={strip.skeleton}>
              <View style={strip.skCircle} />
              <View style={strip.skLine} />
              <View style={[strip.skLine, strip.skLineShort]} />
            </View>
          ))}
        </ScrollView>
      )}

      {!loading && list.length === 0 && (
        <View style={strip.errorWrap}>
          <View style={strip.errorBox}>
            <Ionicons name="cloud-offline" size={24} color={colors.muted} style={strip.errorIcon} />
            <Text style={strip.message}>Weather is unavailable right now. Check your connection and reopen this page.</Text>
          </View>
        </View>
      )}

      {!loading && list.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={strip.row}>
          {list.map((w) => (
            <Pressable
              key={w.city}
              accessibilityRole="button"
              accessibilityLabel={'Plan a trip to ' + w.city + ', now ' + w.temperature + ' degrees'}
              onPress={() => router.push({ pathname: '/planner', params: { city: w.city } })}
              style={({ pressed }) => [strip.card, pressed && landing.pressed]}
            >
              <Ionicons name={getWeatherIcon(w.weatherCode)} size={30} color={colors.accent} />
              <Text style={strip.city} numberOfLines={1}>{w.city}</Text>
              <Text style={strip.temp}>{w.temperature}°C</Text>
              <Text style={strip.desc} numberOfLines={1}>{w.description}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
