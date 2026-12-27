// [ARIF] Layout grup (auth): layar yang boleh dibuka TANPA login. Nama folder "(auth)" tidak muncul di URL.
import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
    </Stack>
  );
}
