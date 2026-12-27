// [UI] Pilihan satu-dari-banyak dalam satu baris sejajar (dipakai untuk jumlah hari).
import { Pressable, Text, View } from 'react-native';
import { planner } from '../styles/planner.styles';

type Option = { label: string; value: number; short?: string }; // short = teks di tombol (default: value)
type Props = {
  options: Option[];
  value: number;
  onChange: (value: number) => void; // callback ke halaman induk
};

export default function SegmentedControl({ options, value, onChange }: Props) {
  return (
    <View style={planner.segment}>
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="button"
            accessibilityLabel={o.label}
            accessibilityState={{ selected }}
            onPress={() => onChange(o.value)}
            style={[planner.segmentItem, selected && planner.segmentItemActive]}
          >
            <Text style={[planner.segmentText, selected && planner.segmentTextActive]}>{o.short ?? o.value}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
