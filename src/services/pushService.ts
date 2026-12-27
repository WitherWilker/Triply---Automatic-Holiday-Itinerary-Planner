// [ADI] Modul 6: push notification jarak jauh (remote).
// Alur 3 arah: (1) app minta izin + token -> (2) token disimpan di backend (Supabase) ->
// (3) backend/pengirim memanggil Expo Push Server -> Expo meneruskan ke FCM (Android) / APNs (iOS).
// Empat langkah di app: cek perangkat fisik -> channel Android -> minta izin -> ambil ExponentPushToken.
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { supabase } from '../lib/supabase';
import { PushRegistration } from '../types/push';

const PUSH_URL = 'https://exp.host/--/api/v2/push/send'; // endpoint Expo Push Service
const PUSH_CHANNEL_ID = 'default';

// Langkah 1 & 2: perangkat harus fisik, dan Android 8+ wajib punya channel.
// Return '' kalau siap, selain itu berisi alasan gagal.
export async function setupDeviceAndChannel(): Promise<string> {
  if (Platform.OS === 'web') {
    return 'Push tokens are not available in the browser. Use a real phone.';
  }
  if (!Device.isDevice) {
    return 'Use a physical device. Emulators cannot get a valid push token.';
  }
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(PUSH_CHANNEL_ID, {
      name: 'General notifications',
      importance: Notifications.AndroidImportance.MAX, // banner + suara + getar
      vibrationPattern: [0, 250, 250, 250],
    });
  }
  return '';
}

// Langkah 3 & 4: minta izin, lalu ambil ExponentPushToken unik milik perangkat ini.
export async function fetchDevicePushToken(): Promise<PushRegistration> {
  const setupError = await setupDeviceAndChannel();
  if (setupError !== '') {
    return { token: null, message: setupError };
  }

  // Langkah 3: izin (cek dulu, baru minta kalau belum diberikan)
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    return { token: null, message: 'Permission denied. Enable notifications in your phone settings.' };
  }

  // Langkah 4: ambil token. projectId dibaca dari konfigurasi proyek (app.json -> extra.eas.projectId)
  try {
    const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
    const tokenData = await Notifications.getExpoPushTokenAsync(projectId ? { projectId } : undefined);
    return { token: tokenData.data, message: 'Device registered.' };
  } catch (e) {
    const reason = e instanceof Error ? e.message : 'unknown error';
    return {
      token: null,
      message: 'Could not get the push token: ' + reason + ' (Push needs a development build, not Expo Go, on SDK 53+.)',
    };
  }
}

// Diagram langkah 3 ("Sends token"): simpan token ke tabel push_tokens milik user yang login.
// upsert = INSERT, atau UPDATE kalau pasangan (user_id, token) sudah ada.
export async function saveTokenToBackend(userId: string, token: string): Promise<void> {
  const { error } = await supabase
    .from('push_tokens')
    .upsert({ user_id: userId, token, platform: Platform.OS }, { onConflict: 'user_id,token' });
  if (error) {
    return Promise.reject(new Error(error.message));
  }
}

// Mengirim push lewat HTTP POST ke Expo Push Service (biasanya dilakukan backend; di sini untuk uji coba).
// `screen` masuk ke "data" supaya app tahu harus membuka layar mana saat notifikasi diketuk.
export async function sendTestPush(token: string, screen: string): Promise<void> {
  const response = await fetch(PUSH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      to: token,
      title: 'Triply: trip update',
      body: 'Tap to open ' + screen,
      sound: 'default',
      channelId: PUSH_CHANNEL_ID,
      data: { screen },
    }),
  });
  const json = await response.json();
  if (!response.ok || json.data?.status === 'error') {
    const reason = json.data?.message ?? json.errors?.[0]?.message ?? 'HTTP ' + response.status;
    return Promise.reject(new Error(reason));
  }
}
