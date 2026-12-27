// [ARIF] Layout root. Modul 4: dibungkus AuthProvider + route guard (penjaga gerbang).
// Guard memakai useSegments() untuk tahu user sedang di grup mana: (auth) atau (app).
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { useEffect, useRef } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { setupNotifications } from '../services/notificationService';
import { routeFromNotification } from '../services/notificationRouter';
import { colors } from '../styles/theme';

setupNotifications(); // [NEW] atur cara notifikasi tampil saat app terbuka

// Komponen ini harus ada DI DALAM AuthProvider supaya bisa memanggil useAuth()
function RootNavigator() {
  const { user, loading } = useAuth();
  const segments = useSegments(); // contoh: ['(auth)', 'login'] atau ['(app)', 'trips']
  const router = useRouter();

  useEffect(() => {
    // Aturan 1: masih memeriksa sesi -> jangan pindah halaman dulu
    if (loading) {
      return;
    }

    const inAuthGroup = segments[0] === '(auth)';

    if (!user && !inAuthGroup) {
      // Aturan 2: belum login tapi masuk area app -> kirim ke login
      router.replace('/login');
    } else if (user && inAuthGroup) {
      // Aturan 3: sudah login tapi masih di halaman login -> kirim ke halaman utama
      router.replace('/');
    }
    // Aturan 4: saat logout, user jadi null -> otomatis masuk aturan 2
  }, [user, loading, segments]);

  // [M6] Perutean notifikasi: 3 kondisi aplikasi
  //  - foreground : addNotificationReceivedListener (notifikasi tiba saat app terbuka)
  //  - background : addNotificationResponseReceivedListener (user mengetuk notifikasi)
  //  - cold start : getLastNotificationResponseAsync (app dibuka dari keadaan mati lewat ketukan)
  // Hanya aktif setelah login (user ada), supaya route guard tidak bentrok.
  const lastRouted = useRef<string>(''); // cegah satu ketukan diproses dua kali
  useEffect(() => {
    if (loading || !user || Platform.OS === 'web') {
      return;
    }
    const handleResponse = (response: Notifications.NotificationResponse) => {
      const key = response.notification.request.identifier + response.notification.date;
      if (key === lastRouted.current) {
        return;
      }
      lastRouted.current = key;
      routeFromNotification(response.notification.request.content.data, router);
    };

    // Cold start: app dibuka dari notifikasi
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) {
        handleResponse(response);
      }
    });
    const receivedSub = Notifications.addNotificationReceivedListener((notification) => {
      console.log('Foreground notification received:', notification.request.content.title);
    });
    const responseSub = Notifications.addNotificationResponseReceivedListener(handleResponse);

    // Bersihkan langganan agar tidak ada listener "zombie"
    return () => {
      receivedSub.remove();
      responseSub.remove();
    };
  }, [loading, user]);

  // Selama loading: tampilkan spinner (tidak ada kedip layar)
  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(app)" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <RootNavigator />
    </AuthProvider>
  );
}
