// [NEW] Gambar kota yang tidak pernah "rusak": kalau `uri` kosong atau gagal dimuat,
// tampil latar berwarna (`tint`) + ikon samar. Dipakai di hero, kartu kota, dan Nearby.
import { Ionicons } from '@expo/vector-icons';
import { ReactNode, useState } from 'react';
import { Image, ImageStyle, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type Props = {
  uri: string;
  tint: string;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode; // ditampilkan di atas gambar (nama kota, label, dll.)
};

export default function CityImage({ uri, tint, style, children }: Props) {
  const [failed, setFailed] = useState<boolean>(false);
  const showImage = uri !== '' && !failed;

  return (
    <View style={[{ backgroundColor: tint, overflow: 'hidden' }, style]}>
      {/* Hiasan cadangan (selalu di bawah gambar) */}
      <Ionicons name="earth" size={150} color="rgba(255,255,255,0.12)" style={styles.deco} />
      {showImage && (
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFill as StyleProp<ImageStyle>}
          resizeMode="cover"
          onError={() => setFailed(true)}
        />
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  deco: { position: 'absolute', right: -20, top: -10 },
});
