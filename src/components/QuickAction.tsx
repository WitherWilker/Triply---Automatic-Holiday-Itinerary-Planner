// [UI] Ubin aksi cepat di halaman utama (ikon + label). Satu ketukan menuju fitur.
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { landing } from '../styles/landing.styles';
import { colors } from '../styles/theme';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
};

export default function QuickAction({ icon, label, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [landing.quickTile, pressed && landing.pressed]}
    >
      <View style={landing.quickIcon}>
        <Ionicons name={icon} size={22} color={colors.accentDark} />
      </View>
      <Text style={landing.quickLabel} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}
