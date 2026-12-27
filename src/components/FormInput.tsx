// [IDRIS] Kolom input dengan label. Semua props TextInput (keyboardType, dll) diteruskan.
// [UI] Ikon di kiri, border berubah saat fokus, dan tombol mata untuk password.
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Text, TextInput, TextInputProps, View } from 'react-native';
import { auth } from '../styles/auth.styles';
import { colors } from '../styles/theme';

type Props = TextInputProps & {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function FormInput({ label, icon, secureTextEntry, ...inputProps }: Props) {
  const [focused, setFocused] = useState<boolean>(false);
  // hidden: true = password disembunyikan (hanya berlaku kalau secureTextEntry)
  const [hidden, setHidden] = useState<boolean>(true);

  return (
    <View style={auth.field}>
      <Text style={auth.label}>{label}</Text>
      <View style={[auth.inputWrap, focused && auth.inputWrapFocus]}>
        {icon && <Ionicons name={icon} size={18} color={focused ? colors.accentDark : colors.muted} style={auth.inputIcon} />}
        <TextInput
          style={auth.inputBare}
          placeholderTextColor={colors.muted}
          secureTextEntry={secureTextEntry && hidden}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...inputProps}
        />
        {secureTextEntry && (
          <Pressable accessibilityRole="button" accessibilityLabel={hidden ? 'Show password' : 'Hide password'} onPress={() => setHidden(!hidden)} style={auth.eye}>
            <Ionicons name={hidden ? 'eye-off' : 'eye'} size={20} color={colors.muted} />
          </Pressable>
        )}
      </View>
    </View>
  );
}
