// [IDRIS] External styles: halaman Saved trips + kartu trip.
import { StyleSheet } from 'react-native';
import { colors, shadow } from './theme';

export const saved = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 22, paddingBottom: 48 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  error: { color: '#C2410C', fontSize: 14, marginBottom: 12 },
  empty: { alignItems: 'center', paddingTop: 40 },
  emptyTitle: { color: colors.ink, fontSize: 20, fontWeight: '800' },
  emptyText: { color: colors.muted, fontSize: 14, marginTop: 6, marginBottom: 20, textAlign: 'center' },

  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.line, ...shadow.card },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  city: { color: colors.ink, fontSize: 20, fontWeight: '800' },
  badge: { backgroundColor: colors.accentSoft, paddingVertical: 4, paddingHorizontal: 12, borderRadius: 999 },
  badgeDone: { backgroundColor: '#D5F0E3' },
  badgeText: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  info: { color: colors.muted, fontSize: 13, marginTop: 6 },
  dateText: { color: colors.deep, fontSize: 13, fontWeight: '700', marginTop: 6 },
  cardActions: { flexDirection: 'row', marginTop: 14 },
  actionButton: { paddingVertical: 12, paddingRight: 20, minHeight: 44, justifyContent: 'center' },
  actionText: { color: colors.deep, fontSize: 14, fontWeight: '700' },
  deleteText: { color: '#C2410C', fontSize: 14, fontWeight: '700' },
});
