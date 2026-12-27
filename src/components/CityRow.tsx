// [NEW] Satu baris kota di daftar "rekomendasi terdekat" (halaman Nearby):
// nomor urut, foto kecil, nama kota, jarak + perkiraan waktu tempuh. Bisa ditekan -> planner.
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { device } from '../styles/device.styles';
import { colors } from '../styles/theme';
import { Destination, } from '../types';
import { NearestCity } from '../types/device';
import { estimateTravel, formatDistance } from '../utils/format';
import CityImage from './CityImage';

type Props = {
  rank: number;
  item: NearestCity;
  destination?: Destination;
  onPress: () => void; // callback dari halaman induk
};

export default function CityRow({ rank, item, destination, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={'Number ' + rank + ', ' + item.city + ', ' + formatDistance(item.distanceKm) + ' away. Plan a trip'}
      onPress={onPress}
      style={({ pressed }) => [device.rowCard, pressed && device.pressed]}
    >
      <CityImage uri={destination?.image ?? ''} tint={destination?.tint ?? colors.deep} style={device.rowThumb}>
        <View style={device.rankBadge}>
          <Text style={device.rankText}>{rank}</Text>
        </View>
      </CityImage>
      <View style={device.rowInfo}>
        <Text style={device.rowCity}>{item.city}</Text>
        <Text style={device.rowMeta}>
          {formatDistance(item.distanceKm)} · {estimateTravel(item.distanceKm)}
        </Text>
        {destination && <Text style={device.rowRegion}>{destination.region}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={22} color={colors.muted} />
    </Pressable>
  );
}
