// [IDRIS] Kotak penampil ExponentPushToken + tombol salin. Dipakai di halaman Notifications.
// Props: token (null = belum terdaftar), onCopy (callback ke halaman induk).
import { Text, View } from 'react-native';
import { push } from '../styles/push.styles';
import PrimaryButton from './PrimaryButton';

type Props = {
  token: string | null;
  onCopy: () => void;
};

export default function TokenBox({ token, onCopy }: Props) {
  return (
    <View>
      <View style={push.tokenBox}>
        <Text style={push.tokenLabel}>EXPONENT PUSH TOKEN</Text>
        {/* conditional rendering: token masih null sebelum perangkat didaftarkan */}
        {token ? (
          <Text style={push.tokenText} selectable>
            {token}
          </Text>
        ) : (
          <Text style={push.tokenEmpty}>No token yet. Register this device first.</Text>
        )}
      </View>
      {token && <PrimaryButton label="Copy token" icon="copy" variant="outline" onPress={onCopy} />}
    </View>
  );
}
