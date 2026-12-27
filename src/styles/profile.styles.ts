// [ARIF] External styles: halaman profile & bar akun di halaman utama.
import { StyleSheet } from 'react-native';
import { colors, shadow } from './theme';

export const profile = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 22, paddingBottom: 48 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: colors.line, ...shadow.card },
  label: { color: colors.muted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  value: { color: colors.ink, fontSize: 16, fontWeight: '700', marginTop: 4, marginBottom: 12 },
  sectionTitle: { color: colors.ink, fontSize: 20, fontWeight: '800', marginTop: 12, marginBottom: 10 },
  status: { color: colors.muted, fontSize: 13, marginTop: 10 },

  // Bar akun di halaman utama
  accountBar: { backgroundColor: colors.deep, paddingHorizontal: 22, paddingVertical: 16 },
  accountText: { color: colors.white, fontSize: 15, fontWeight: '700', marginBottom: 12 },
  accountRow: { flexDirection: 'row' },
  accountGap: { width: 10 },
});
