// [ARIF] External styles: deretan cuaca 3 kota di halaman utama.
// [UI] Kartu berbayang, skeleton saat loading, pesan error ramah.
import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from './theme';

export const strip = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, paddingHorizontal: 22, paddingBottom: 10 },
  card: { width: 112, backgroundColor: colors.card, borderRadius: radius.lg, padding: 12, alignItems: 'center', ...shadow.card },
  errorWrap: { paddingHorizontal: 22 },
  city: { color: colors.ink, fontSize: 13, fontWeight: '700', marginTop: 6 },
  temp: { color: colors.ink, fontSize: 22, fontWeight: '800', marginTop: 2 },
  desc: { color: colors.muted, fontSize: 11, marginTop: 2, textAlign: 'center' },
  center: { alignItems: 'center', paddingVertical: 12 },
  message: { color: colors.muted, fontSize: 14, flex: 1, lineHeight: 20 },

  // Skeleton
  skeleton: { width: 112, backgroundColor: colors.card, borderRadius: radius.lg, padding: 12, alignItems: 'center', height: 118 },
  skCircle: { width: 30, height: 30, borderRadius: 15, backgroundColor: colors.line },
  skLine: { height: 10, borderRadius: 5, backgroundColor: colors.line, marginTop: 10, width: '70%' },
  skLineShort: { width: '40%' },

  // Error
  errorBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.line },
  errorIcon: { marginRight: 10 },
});
