// [IDRIS] Satu baris info: label kecil di atas, nilai di bawah. Dipakai di halaman Nearby.
// [UI] `right` (opsional): elemen di sisi kanan baris, mis. badge akurasi.
import { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { device } from '../styles/device.styles';

type Props = {
  label: string;
  value: string;
  right?: ReactNode;
};

export default function InfoRow({ label, value, right }: Props) {
  return (
    <View style={device.row}>
      <View style={device.rowText}>
        <Text style={device.label}>{label}</Text>
        <Text style={device.value}>{value}</Text>
      </View>
      {right}
    </View>
  );
}
