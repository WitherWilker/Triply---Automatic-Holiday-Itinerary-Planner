// [ARIF] Tombol yang dipakai ulang. Ikon dari @expo/vector-icons.
// [UI] Varian: primary | outline | light (untuk latar gelap). Ada efek saat ditekan.
// `compact` memperkecil padding horizontal (untuk tombol yang berdampingan).
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text } from 'react-native';
import { landing } from '../styles/landing.styles';
import { colors } from '../styles/theme';

type Props = {
  label: string;
  onPress: () => void; // callback function: dijalankan saat tombol ditekan
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: 'primary' | 'outline' | 'light';
  compact?: boolean;
};

export default function PrimaryButton({ label, onPress, icon, variant = 'primary', compact = false }: Props) {
  const buttonStyle = variant === 'outline' ? landing.buttonOutline : variant === 'light' ? landing.buttonLight : landing.buttonPrimary;
  const textStyle = variant === 'primary' ? landing.buttonTextLight : landing.buttonTextDark;
  const iconColor = variant === 'primary' ? colors.white : colors.ink;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [buttonStyle, compact && landing.buttonCompact, pressed && landing.pressed]}
    >
      <Text style={textStyle} numberOfLines={1}>
        {label}
      </Text>
      {icon && <Ionicons name={icon} size={18} color={iconColor} style={{ marginLeft: 8 }} />}
    </Pressable>
  );
}
