// [ARIF] Hero: gambar berganti otomatis tiap 6 detik (useState + useEffect).
// Tombol memakai router.push() untuk pindah ke halaman planner.
// [UI] Lebih pendek (420px), gambar berganti dengan fade, titik indikator bisa ditekan,
// gradasi gelap di bawah, sapaan user di pojok kanan atas, dan area aman (notch) dihormati.
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { destinations } from '../data/destinations';
import { landing } from '../styles/landing.styles';
import CityImage from './CityImage';
import PrimaryButton from './PrimaryButton';
import Scrim from './Scrim';

type Props = { username?: string };

export default function HeroSection({ username }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // useState: menyimpan nomor kota yang sedang tampil
  const [index, setIndex] = useState(0);

  // [UI] fade: gambar baru muncul perlahan di atas gambar sebelumnya
  const fade = useRef(new Animated.Value(1)).current;
  const prevIndex = useRef(0);

  // useEffect: jalan sekali saat komponen muncul, membuat timer 6 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % destinations.length);
    }, 6000);

    // cleanup: timer dihentikan saat komponen hilang
    return () => clearInterval(timer);
  }, []);

  // [UI] setiap nomor kota berubah, jalankan animasi fade-in
  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }).start(() => {
      prevIndex.current = index;
    });
  }, [index, fade]);

  const current = destinations[index];
  const previous = destinations[prevIndex.current];

  const handleStart = () => {
    router.push({ pathname: '/planner', params: { city: current.name } });
  };

  return (
    <View style={landing.hero}>
      {/* [UI v2] CityImage: kalau foto kosong/gagal, tampil warna kota (tint) */}
      <CityImage uri={previous.image} tint={previous.tint} style={StyleSheet.absoluteFill} />
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade }]}>
        <CityImage uri={current.image} tint={current.tint} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <Scrim />

      <View style={[landing.heroContent, { paddingTop: insets.top + 12 }]}>
        <View style={landing.heroTop}>
          <Text style={landing.brand}>Triply</Text>
          {username ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Open profile" onPress={() => router.push('/profile')} style={landing.greeting}>
              <Ionicons name="person-circle" size={20} color="#FFFFFF" />
              <Text style={landing.greetingText} numberOfLines={1}>
                {username}
              </Text>
            </Pressable>
          ) : null}
        </View>

        <View>
          <Text style={landing.heroTitle}>{'Plan Less.\nTravel More.'}</Text>
          <Text style={landing.heroText} numberOfLines={2}>
            {current.name} · {current.description}
          </Text>
          <PrimaryButton label={'Plan my ' + current.name + ' trip'} icon="arrow-forward" onPress={handleStart} />

          <View style={landing.dots}>
            {destinations.map((d, i) => (
              <Pressable
                key={d.id}
                accessibilityRole="button"
                accessibilityLabel={'Show ' + d.name}
                hitSlop={8}
                onPress={() => setIndex(i)}
                style={[landing.dot, i === index ? landing.dotActive : landing.dotIdle]}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
