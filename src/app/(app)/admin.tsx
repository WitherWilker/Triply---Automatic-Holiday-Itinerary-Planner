// Halaman Admin (route "/admin"): melihat dan menghapus trip semua user.
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import { useAuth } from '../../context/AuthContext';
import { adminDeleteTrip, fetchAllTrips } from '../../services/adminService';
import { profile } from '../../styles/profile.styles';
import { colors } from '../../styles/theme';
import { AdminTrip } from '../../types/role';

export default function AdminScreen() {
  const { role } = useAuth();
  const [trips, setTrips] = useState<AdminTrip[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [confirmId, setConfirmId] = useState<string>(''); // hapus butuh 2x ketuk

  const load = () => {
    setLoading(true);
    fetchAllTrips()
      .then((data) => {
        setTrips(data);
        setError('');
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (role === 'admin') {
      load();
    }
  }, [role]);

  // Penjaga halaman: selain admin dikembalikan ke home
  if (role !== 'admin') {
    return <Redirect href="/" />;
  }

  const handleDelete = async (id: string) => {
    if (confirmId !== id) {
      setConfirmId(id);
      return;
    }
    try {
      await adminDeleteTrip(id);
      setTrips((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      setError('Delete failed: ' + (e instanceof Error ? e.message : 'unknown error'));
    }
    setConfirmId('');
  };

  return (
    <FlatList
      style={profile.page}
      contentContainerStyle={profile.content}
      data={trips}
      keyExtractor={(item) => item.id}
      refreshing={loading}
      onRefresh={load}
      ListHeaderComponent={
        <View>
          <Text style={profile.sectionTitle}>All user trips ({trips.length})</Text>
          {error !== '' && <Text style={profile.status}>{error}</Text>}
          {loading && <ActivityIndicator color={colors.accent} />}
        </View>
      }
      ListEmptyComponent={loading ? undefined : <Text style={profile.status}>No trips found.</Text>}
      renderItem={({ item }) => (
        <View style={profile.card}>
          <Text style={profile.label}>{item.email}</Text>
          <Text style={profile.value}>
            {item.city} · {item.days} days · {item.status}
          </Text>
          <PrimaryButton
            label={confirmId === item.id ? 'Tap again to delete' : 'Delete trip'}
            icon="trash"
            variant="outline"
            onPress={() => handleDelete(item.id)}
          />
        </View>
      )}
    />
  );
}
