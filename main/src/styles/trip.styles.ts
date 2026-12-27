// [IDRIS] External styles: ringkasan trip, kartu hari, kartu fitur.
// [UI] Itinerary bergaya timeline (garis + titik), kotak biaya lebih menonjol.
import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from './theme';

export const trip = StyleSheet.create({
  // Ringkasan
  summaryCard: { backgroundColor: colors.deep, borderRadius: radius.lg, padding: 20, marginBottom: 16, ...shadow.card },
  summaryTitle: { color: colors.white, fontSize: 26, fontWeight: '800' },
  summaryText: { color: colors.white, opacity: 0.9, fontSize: 14, marginTop: 4 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  chip: { backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 4, paddingHorizontal: 12, borderRadius: 999, marginRight: 8, marginBottom: 6 },
  chipText: { color: colors.white, fontSize: 12, fontWeight: '600' },
  costBox: { marginTop: 12, padding: 14, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.14)' },
  costLabel: { color: colors.white, opacity: 0.85, fontSize: 13 },
  costValue: { color: colors.white, fontSize: 30, fontWeight: '800', marginTop: 2 },

  budgetLine: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  budgetStatus: { color: colors.white, fontSize: 14, fontWeight: '800', marginTop: 8 },
  budgetNote: { color: colors.white, opacity: 0.7, fontSize: 11, marginTop: 6, lineHeight: 15 },

  // Kartu hari
  dayCard: { backgroundColor: colors.card, borderRadius: radius.lg, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: colors.line, ...shadow.card },
  dayLabel: { color: colors.accentDark, fontWeight: '800', fontSize: 13, letterSpacing: 1 },
  dayTitle: { color: colors.ink, fontSize: 20, fontWeight: '800', marginBottom: 12 },
  emptyText: { color: colors.muted, fontSize: 14 },

  // Timeline
  stopRow: { flexDirection: 'row' },
  timeline: { width: 20, alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.accent, marginTop: 4, borderWidth: 2, borderColor: colors.accentSoft },
  line: { flex: 1, width: 2, backgroundColor: colors.line, marginTop: 4 },
  stopBody: { flex: 1, paddingLeft: 12, paddingBottom: 18 },
  timePill: { alignSelf: 'flex-start', backgroundColor: colors.accentSoft, paddingVertical: 2, paddingHorizontal: 10, borderRadius: 999, marginBottom: 6 },
  stopTime: { color: colors.accentDark, fontWeight: '800', fontSize: 12 },
  stopName: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  stopDesc: { color: colors.muted, fontSize: 13, marginTop: 2, lineHeight: 18 },
  extraTag: { color: colors.accentDark, fontSize: 11, fontWeight: '700', marginTop: 4 },
  stopMeta: { color: colors.deep, fontSize: 12, marginTop: 6, fontWeight: '600' },

  // Kartu fitur
  featureCard: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: colors.line },
  featureIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  featureBody: { flex: 1 },
  featureTitle: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  featureText: { color: colors.muted, fontSize: 13, marginTop: 2 },
});
