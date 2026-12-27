// [IDRIS] Kartu satu hari: daftar pemberhentian (pakai .map()).
// [UI] Tampilan timeline: titik + garis vertikal, jam dalam pill.
import { Text, View } from 'react-native';
import { trip } from '../styles/trip.styles';
import { DayPlan } from '../types';
import { formatRupiah, getRatingLabel } from '../utils/format';

type Props = { plan: DayPlan };

export default function DayCard({ plan }: Props) {
  return (
    <View style={trip.dayCard}>
      <Text style={trip.dayLabel}>DAY {plan.day}</Text>
      <Text style={trip.dayTitle}>{plan.stops.length === 0 ? 'Free day' : plan.stops.length + ' places to visit'}</Text>

      {/* Condition: kalau tidak ada tempat, tampilkan pesan */}
      {plan.stops.length === 0 ? (
        <Text style={trip.emptyText}>No more places left for your preferences and budget. Enjoy a relaxed day or explore on your own.</Text>
      ) : (
        plan.stops.map((stop, i) => (
          <View key={stop.place.id} style={trip.stopRow}>
            {/* kolom timeline: titik, lalu garis ke tempat berikutnya */}
            <View style={trip.timeline}>
              <View style={trip.dot} />
              {i < plan.stops.length - 1 && <View style={trip.line} />}
            </View>

            <View style={trip.stopBody}>
              <View style={trip.timePill}>
                <Text style={trip.stopTime}>{stop.time}</Text>
              </View>
              <Text style={trip.stopName}>{stop.place.name}</Text>
              <Text style={trip.stopDesc}>{stop.place.description}</Text>
              {/* inline style: warna rating tergantung nilainya */}
              <Text style={[trip.stopMeta, { color: stop.place.rating >= 4.6 ? '#1F8A5B' : '#0F4C5C' }]}>
                ★ {stop.place.rating} · {getRatingLabel(stop.place.rating)} · {stop.place.duration} min · {formatRupiah(stop.place.cost)}
              </Text>
              {stop.extra && <Text style={trip.extraTag}>Also recommended</Text>}
            </View>
          </View>
        ))
      )}
    </View>
  );
}
