// [ADI] Halaman "Saved trips" (route "/trips"). Codelab 5:
// SELECT (load), pull-to-refresh, UPDATE & DELETE dengan Optimistic UI + rollback kalau gagal.
// Data besar (100rb+ baris): dimuat per halaman (50 baris) dengan infinite scroll.
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import SavedTripCard from '../../components/SavedTripCard';
import { cancelTripReminder, scheduleTripReminder } from '../../services/notificationService';
import { deleteTrip, fetchTrips, updateTripStatus } from '../../services/tripService';
import { saved } from '../../styles/saved.styles';
import { colors } from '../../styles/theme';
import { SavedTrip } from '../../types/trip';

export default function TripsScreen() {
  const router = useRouter();
  const [trips, setTrips] = useState<SavedTrip[]>([]);
  const [total, setTotal] = useState<number>(0); // total baris milik user di database
  const [loading, setLoading] = useState<boolean>(true); // loading pertama
  const [refreshing, setRefreshing] = useState<boolean>(false); // pull-to-refresh
  const [loadingMore, setLoadingMore] = useState<boolean>(false); // memuat halaman berikutnya
  const [error, setError] = useState<string>('');

  // Ambil halaman pertama (saat halaman dibuka & saat pull-to-refresh)
  const loadFirstPage = () => {
    return fetchTrips(0)
      .then((res) => {
        setTrips(res.trips);
        setTotal(res.total);
        setError('');
      })
      .catch((e: Error) => setError(e.message));
  };

  // useEffect: ambil data sekali saat halaman dibuka
  useEffect(() => {
    loadFirstPage().finally(() => setLoading(false));
  }, []);

  // Pull-to-refresh: tarik daftar ke bawah
  const handleRefresh = () => {
    setRefreshing(true);
    loadFirstPage().finally(() => setRefreshing(false));
  };

  // Infinite scroll: dipanggil saat scroll mendekati dasar daftar
  const handleLoadMore = () => {
    if (loadingMore || refreshing || trips.length >= total) {
      return; // sedang memuat, atau semua data sudah termuat
    }
    setLoadingMore(true);
    fetchTrips(trips.length) // offset = jumlah baris yang sudah tampil
      .then((res) => {
        setTrips((prev) => [...prev, ...res.trips]);
        setTotal(res.total);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoadingMore(false));
  };

  // Optimistic UI: layar diubah DULU, baru kirim ke server. Kalau gagal -> kembalikan.
  const handleToggle = async (trip: SavedTrip) => {
    const oldTrips = trips;
    const newStatus = trip.status === 'planned' ? 'done' : 'planned';
    setTrips(trips.map((t) => (t.id === trip.id ? { ...t, status: newStatus } : t)));
    try {
      await updateTripStatus(trip.id, newStatus);
      // [NEW] Selesai -> batalkan pengingat. Kembali ke planned -> jadwalkan lagi (kalau ada tanggalnya).
      if (newStatus === 'done') {
        await cancelTripReminder(trip.id);
      } else if (trip.start_date) {
        await scheduleTripReminder(trip.id, trip.city, trip.start_date);
      }
    } catch (e) {
      setTrips(oldTrips); // rollback
      setError('Update failed: ' + (e instanceof Error ? e.message : 'unknown error'));
    }
  };

  const handleDelete = async (trip: SavedTrip) => {
    const oldTrips = trips;
    const oldTotal = total;
    setTrips(trips.filter((t) => t.id !== trip.id));
    setTotal(total - 1);
    try {
      await deleteTrip(trip.id);
      await cancelTripReminder(trip.id); // [NEW] hapus trip = hapus pengingatnya
    } catch (e) {
      setTrips(oldTrips); // rollback
      setTotal(oldTotal);
      setError('Delete failed: ' + (e instanceof Error ? e.message : 'unknown error'));
    }
  };

  if (loading) {
    return (
      <View style={saved.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }
  return (
    <FlatList
      style={saved.page}
      contentContainerStyle={saved.content}
      data={trips}
      keyExtractor={(item) => item.id}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      ListHeaderComponent={
        <View>
          {error !== '' ? <Text style={saved.error}>{error}</Text> : null}
          <Text style={saved.info}>
            Showing {trips.length} of {total} trips
          </Text>
        </View>
      }
      ListFooterComponent={loadingMore ? <ActivityIndicator color={colors.accent} /> : undefined}
      ListEmptyComponent={
        <View style={saved.empty}>
          <Text style={saved.emptyTitle}>No saved trips yet</Text>
          <Text style={saved.emptyText}>Create an itinerary and press "Save this trip".</Text>
          <PrimaryButton label="Plan a trip" icon="airplane" onPress={() => router.push('/planner')} />
        </View>
      }
      renderItem={({ item }) => (
        <SavedTripCard trip={item} onToggle={() => handleToggle(item)} onDelete={() => handleDelete(item)} />
      )}
    />
  );
}