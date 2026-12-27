// [ARIF] Halaman profile (route "/profile"): data user dari AuthContext, demo vault, tes koneksi, sign out.
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import SecureVaultDemo from '../../components/SecureVaultDemo';
import { useAuth } from '../../context/AuthContext';
import { SUPABASE_URL } from '../../lib/supabase';
import { checkConnection } from '../../services/tripService';
import { profile } from '../../styles/profile.styles';

export default function ProfileScreen() {
  // Semua data user diambil dari AuthContext, tidak perlu baca SecureStore lagi
  const { user, signOut, role } = useAuth();
  const [connection, setConnection] = useState<string>('');

  // user_metadata berisi data yang dikirim saat sign up
  const username = user?.user_metadata?.username ?? '-';

  const handleTest = () => {
    setConnection('Testing...');
    checkConnection()
      .then((text) => setConnection(text))
      .catch(() => setConnection('Cannot reach Supabase.'));
  };

  return (
    <ScrollView style={profile.page} contentContainerStyle={profile.content}>
      <View style={profile.card}>
        <Text style={profile.label}>USERNAME</Text>
        <Text style={profile.value}>{username}</Text>
        <Text style={profile.label}>EMAIL</Text>
        <Text style={profile.value}>{user?.email}</Text>
        <Text style={profile.label}>ROLE</Text>
        <Text style={profile.value}>{role}</Text>
        <Text style={profile.label}>USER ID</Text>
        <Text style={profile.value}>{user?.id}</Text>
      </View>

      <PrimaryButton label="Sign out" icon="log-out" onPress={signOut} />

      <Text style={profile.sectionTitle}>Cloud connection</Text>
      <View style={profile.card}>
        <Text style={profile.label}>TARGET URL</Text>
        <Text style={profile.value}>{SUPABASE_URL || '(not set)'}</Text>
        <PrimaryButton label="Test cloud connection" variant="outline" onPress={handleTest} />
        {connection !== '' && <Text style={profile.status}>{connection}</Text>}
      </View>

      <Text style={profile.sectionTitle}>Secure vault demo</Text>
      <View style={profile.card}>
        <SecureVaultDemo />
      </View>
    </ScrollView>
  );
}
