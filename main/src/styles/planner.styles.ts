// [IDRIS] External styles: halaman planner (form) dan halaman result.
// [UI] Bagian form bernomor, segmented control, bar bawah yang menempel.
import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from './theme';

export const planner = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 18, paddingBottom: 20 },

  // Bagian form bernomor
  section: { marginBottom: 18 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  sectionHeadText: { flex: 1 },
  stepBadge: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.deep, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  stepText: { color: colors.white, fontSize: 13, fontWeight: '800' },
  label: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  hint: { color: colors.muted, fontSize: 12, marginTop: 1 },
  hintError: { color: colors.danger, fontWeight: '700' },

  // Chip
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.line, paddingHorizontal: 14, minHeight: 42, marginBottom: 10 },
  searchInput: { flex: 1, color: colors.ink, fontSize: 15, paddingVertical: 10, marginLeft: 8 },
  hScroll: { paddingRight: 18 },
  noResult: { color: colors.muted, fontSize: 14, paddingVertical: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', paddingVertical: 11, paddingHorizontal: 16, borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.line, backgroundColor: colors.card, marginRight: 8, marginBottom: 8, minHeight: 44 },
  chipCompact: { paddingVertical: 6, paddingHorizontal: 12, minHeight: 36, marginRight: 6, marginBottom: 6 },
  chipText: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  chipTextCompact: { fontSize: 13 },

  // Segmented control (jumlah hari)
  segment: { flexDirection: 'row', backgroundColor: colors.tealSoft, borderRadius: radius.md, padding: 4 },
  segmentItem: { flex: 1, minHeight: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  segmentItemActive: { backgroundColor: colors.deep },
  segmentText: { color: colors.ink, fontSize: 15, fontWeight: '700' },

  segmentTextActive: { color: colors.white },

  // Kartu pengelompokan + stepper (hari & traveler)
  card: { backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, padding: 12 },
  divider: { height: 1, backgroundColor: colors.line, marginVertical: 12 },
  fieldLabel: { color: colors.muted, fontSize: 12, fontWeight: '700', letterSpacing: 0.5, marginBottom: 8 },
  stepRow: { flexDirection: 'row', alignItems: 'center' },
  stepInfo: { flex: 1 },
  stepLabel: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  stepUnit: { color: colors.muted, fontSize: 12 },
  stepBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  stepBtnOff: { opacity: 0.3 },
  stepBtnText: { color: colors.ink, fontSize: 22, fontWeight: '600', marginTop: -2 },
  stepValue: { color: colors.ink, fontSize: 22, fontWeight: '800', minWidth: 48, textAlign: 'center' },

  // Bar bawah (ringkasan + aksi)
  barSummary: { color: colors.muted, fontSize: 13, fontWeight: '600', marginBottom: 8, textAlign: 'center' },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  barFlex1: { flex: 1 },
  barFlex2: { flex: 2 },

  error: { color: colors.danger, fontSize: 14, marginBottom: 8, textAlign: 'center', fontWeight: '600' },
  success: { color: colors.success, fontSize: 14, marginBottom: 8, textAlign: 'center', fontWeight: '600' },
  actions: { marginTop: 28 },
  actionGap: { height: 12 },
  cardShadow: shadow.card,
});
