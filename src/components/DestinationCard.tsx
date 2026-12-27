// [ARIF] Satu kartu kota. Kartu mengirim nama kota ke halaman planner lewat router.push().
// [UI] Seluruh kartu bisa ditekan (tanpa tombol terpisah), nama kota di atas gambar.
// [UI v2] Gambar memakai CityImage (aman kalau foto kosong), ada label wilayah.
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { landing } from '../styles/landing.styles';
import { Destination } from '../types';
import CityImage from './CityImage';
import Scrim from './Scrim';

type Props = { destination: Destination };

export default function DestinationCard({ destination }: Props) {
  const router = useRouter();

  const handlePlan = () => {
    router.push({ pathname: '/planner', params: { city: destination.name } });
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={'Plan a trip to ' + destination.name}
      onPress={handlePlan}
      style={({ pressed }) => [landing.destCard, pressed && landing.pressed]}
    >
      <View style={landing.destInner}>
        <CityImage uri={destination.image} tint={destination.tint} style={landing.destImageWrap}>
          <Scrim />
          <View style={landing.destRegion}>
            <Text style={landing.destRegionText}>{destination.region}</Text>
          </View>
          <Text style={landing.destName}>{destination.name}</Text>
        </CityImage>
        <View style={landing.destBody}>
          <Text style={landing.destDesc} numberOfLines={2}>
            {destination.description}
          </Text>
          <View style={landing.destArrow}>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </View>
        </View>
      </View>
    </Pressable>
  );
}
