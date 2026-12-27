// [IDRIS] Pilihan yang bisa ditekan (kota, kategori, durasi). Berubah warna kalau `selected`.
// [UI v2] Pilihan aktif berwarna teal. [UI v3] `compact` = chip lebih kecil supaya form lebih ringkas.
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text } from 'react-native';
import { planner } from '../styles/planner.styles';
import { colors } from '../styles/theme';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void; // callback dari halaman induk
  icon?: keyof typeof Ionicons.glyphMap;
  compact?: boolean;
};

export default function Chip({ label, selected, onPress, icon, compact = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        planner.chip,
        compact && planner.chipCompact,
        selected && { backgroundColor: colors.deep, borderColor: colors.deep },
        pressed && { opacity: 0.8, transform: [{ scale: 0.97 }] },
      ]}
    >
      {icon && <Ionicons name={icon} size={compact ? 14 : 16} color={selected ? colors.white : colors.deep} style={{ marginRight: 5 }} />}
      <Text style={[planner.chipText, compact && planner.chipTextCompact, selected && { color: colors.white }]}>{label}</Text>
    </Pressable>
  );
}
