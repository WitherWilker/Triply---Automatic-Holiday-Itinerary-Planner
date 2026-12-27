// [IDRIS] Satu kartu trip yang tersimpan: kota, info, status, tombol ubah status & hapus.
import { Pressable, Text, View } from 'react-native';
import { saved } from '../styles/saved.styles';
import { SavedTrip } from '../types/trip';
import { countdownLabel, formatDateRange } from '../utils/date';
import { formatRupiah } from '../utils/format';

type Props = {
  trip: SavedTrip;
  onToggle: () => void; // callback: ubah status
  onDelete: () => void; // callback: hapus
};

export default function SavedTripCard({ trip, onToggle, onDelete }: Props) {
  const isDone = trip.status === 'done';

  return (
    <View style={saved.card}>
      <View style={saved.cardTop}>
        <Text style={saved.city}>{trip.city}</Text>
        {/* style digabung: style dasar + style tambahan kalau sudah selesai */}
        <View style={[saved.badge, isDone && saved.badgeDone]}>
          <Text style={saved.badgeText}>{isDone ? 'Done' : 'Planned'}</Text>
        </View>
      </View>
      <Text style={saved.info}>
        {trip.days} {trip.days === 1 ? 'day' : 'days'} · {trip.travelers} traveler(s) · {formatRupiah(trip.total_per_person)} / person
      </Text>
      <Text style={saved.info}>{trip.categories.join(', ')}</Text>
      {/* [NEW] tanggal berangkat + hitung mundur (trip lama tanpa tanggal tidak menampilkannya) */}
      {trip.start_date && (
        <Text style={saved.dateText}>
          {formatDateRange(trip.start_date, trip.days)}{!isDone ? ' · ' + countdownLabel(trip.start_date) : ''}
        </Text>
      )}

      <View style={saved.cardActions}>
        <Pressable accessibilityRole="button" onPress={onToggle} style={saved.actionButton}>
          <Text style={saved.actionText}>{isDone ? 'Mark as planned' : 'Mark as done'}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onDelete} style={saved.actionButton}>
          <Text style={saved.deleteText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}
