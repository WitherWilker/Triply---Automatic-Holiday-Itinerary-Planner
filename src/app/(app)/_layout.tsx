// [ARIF] Layout grup (app): layar yang hanya boleh dibuka SETELAH login.
// Isinya Stack dari Modul 2 (dipindah ke sini). Setiap name harus sama dengan nama file.
// [UI] Header tanpa garis bayangan, judul di tengah, latar layar sama dengan tema.
import { Stack } from 'expo-router';
import { colors } from '../../styles/theme';

export default function AppLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.deep },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '700' },
        headerShadowVisible: false,
        headerTitleAlign: 'center',
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="planner" options={{ title: 'Plan your trip' }} />
      <Stack.Screen name="result" options={{ title: 'Your itinerary' }} />
      <Stack.Screen name="trips" options={{ title: 'Saved trips' }} />
      <Stack.Screen name="profile" options={{ title: 'My profile' }} />
      <Stack.Screen name="nearby" options={{ title: 'Nearby destination' }} />
      <Stack.Screen name="push" options={{ title: 'Notifications' }} />
      <Stack.Screen name="admin" options={{ title: 'Admin panel' }} />
    </Stack>
  );
}
