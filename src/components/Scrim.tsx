// [UI] Lapisan gelap berundak (gradasi) di bagian bawah gambar, supaya teks putih terbaca
// tanpa perlu library tambahan. Taruh di dalam View/ImageBackground yang `position: relative`.
import { DimensionValue, StyleSheet, View } from 'react-native';

const bands: { height: DimensionValue; alpha: number }[] = [
  { height: '100%', alpha: 0.1 },
  { height: '70%', alpha: 0.16 },
  { height: '45%', alpha: 0.22 },
  { height: '25%', alpha: 0.28 },
];

export default function Scrim() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {bands.map((b) => (
        <View
          key={String(b.height)}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: b.height, backgroundColor: `rgba(8,20,26,${b.alpha})` }}
        />
      ))}
    </View>
  );
}
