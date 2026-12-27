// [IDRIS] Halaman Notifications (route "/push"). Modul 6:
// (1) daftarkan perangkat -> ExponentPushToken, (2) kirim push uji coba, (3) pengingat lokal terjadwal + batalkan.
// useState menyimpan token, pesan, dan id notifikasi terjadwal. Fungsi berat ada di services/.
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import InfoRow from '../../components/InfoRow';
import PrimaryButton from '../../components/PrimaryButton';
import TokenBox from '../../components/TokenBox';
import { useAuth } from '../../context/AuthContext';
import { cancelTripReminder, countScheduledReminders, scheduleTestReminder } from '../../services/notificationService';
import { fetchDevicePushToken, saveTokenToBackend, sendTestPush } from '../../services/pushService';
import { device } from '../../styles/device.styles';
import { push } from '../../styles/push.styles';
import { colors } from '../../styles/theme';

export default function PushScreen() {
  const { user } = useAuth();
  const [token, setToken] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [testId, setTestId] = useState<string | null>(null); // id pengingat uji coba (untuk dibatalkan)
  const [scheduledCount, setScheduledCount] = useState<number>(0);

  // Hitung pengingat yang sedang menunggu (saat halaman dibuka)
  const refreshCount = () => {
    countScheduledReminders().then(setScheduledCount);
  };
  useEffect(() => {
    refreshCount();
  }, []);

  // 1. Daftarkan perangkat: izin -> token -> simpan ke backend
  const handleRegister = async () => {
    setLoading(true);
    setMessage('');
    const result = await fetchDevicePushToken();
    setToken(result.token);
    setMessage(result.message);
    if (result.token && user) {
      try {
        await saveTokenToBackend(user.id, result.token);
        setMessage('Device registered and the token was saved to the backend.');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (e) {
        setMessage('Got the token, but saving it failed: ' + (e instanceof Error ? e.message : 'unknown error'));
      }
    }
    setLoading(false);
  };

  const handleCopy = async () => {
    if (token) {
      await Clipboard.setStringAsync(token);
      setMessage('Token copied. You can paste it at expo.dev/notifications.');
    }
  };

  // 2. Kirim push ke diri sendiri; `screen` menentukan layar yang terbuka saat notifikasi diketuk
  const handleSendPush = async (screen: string) => {
    if (!token) {
      setMessage('Register this device first to get a token.');
      return;
    }
    try {
      await sendTestPush(token, screen);
      setMessage('Push sent! Put the app in the background and tap the notification.');
    } catch (e) {
      setMessage('Sending failed: ' + (e instanceof Error ? e.message : 'unknown error'));
    }
  };

  // 3. Pemberitahuan lokal terjadwal (5 detik) dan pembatalan berdasarkan id
  const handleSchedule = async () => {
    const id = await scheduleTestReminder(5);
    if (id === null) {
      setMessage('Could not schedule. Allow notifications first (and use the phone app, not the browser).');
      return;
    }
    setTestId(id);
    setMessage('Reminder scheduled in 5 seconds. Cancel it now to see it never fire.');
    refreshCount();
  };

  const handleCancel = async () => {
    if (testId === null) {
      return;
    }
    await cancelTripReminder(testId); // batalkan HANYA notifikasi dengan id ini
    setTestId(null);
    setMessage('Reminder canceled.');
    refreshCount();
  };

  return (
    <ScrollView style={device.page} contentContainerStyle={device.content}>
      <Text style={device.title}>Notifications</Text>
      <Text style={device.subtitle}>Register your phone for push, send a test, and manage local reminders.</Text>

      <View style={device.card}>
        <Text style={push.cardTitle}>1. Push token</Text>
        <Text style={push.cardHint}>Each phone has a unique token. The server needs it to send you a push.</Text>
        <TokenBox token={token} onCopy={handleCopy} />
        <View style={push.buttonGap}>
          {loading ? (
            <ActivityIndicator color={colors.accent} />
          ) : (
            <PrimaryButton label="Register this device" icon="phone-portrait" onPress={handleRegister} />
          )}
        </View>
      </View>

      <View style={device.card}>
        <Text style={push.cardTitle}>2. Send a test push</Text>
        <Text style={push.cardHint}>Sent through the Expo Push Service. Tapping it opens the screen you pick.</Text>
        <PrimaryButton label="Push → Saved trips" icon="bookmark" onPress={() => handleSendPush('/trips')} />
        <View style={push.buttonGap}>
          <PrimaryButton label="Push → Nearby" icon="locate" variant="outline" onPress={() => handleSendPush('/nearby')} />
        </View>
      </View>

      <View style={device.card}>
        <Text style={push.cardTitle}>3. Local reminders</Text>
        <Text style={push.cardHint}>Trip reminders (3 days before) are scheduled on this phone, no internet needed.</Text>
        <InfoRow label="SCHEDULED REMINDERS" value={String(scheduledCount)} />
        <PrimaryButton label="Remind me in 5 seconds" icon="alarm" onPress={handleSchedule} />
        {testId !== null && (
          <View style={push.buttonGap}>
            <PrimaryButton label="Cancel that reminder" icon="close-circle" variant="outline" onPress={handleCancel} />
          </View>
        )}
      </View>

      {message !== '' && (
        <View style={push.statusBox}>
          <Ionicons name="information-circle" size={20} color={colors.accentDark} />
          <Text style={push.statusText}>{message}</Text>
        </View>
      )}
    </ScrollView>
  );
}
