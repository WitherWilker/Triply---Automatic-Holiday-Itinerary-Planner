// [IDRIS] External styles: halaman Nearby (Modul 5).
// [UI] Empty state, kartu kota terdekat bergambar, badge akurasi, kotak peringatan.
import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from './theme';

export const device = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 22, paddingBottom: 48 },
  title: { color: colors.ink, fontSize: 26, fontWeight: '800' },
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 4, marginBottom: 20 },
  error: { color: colors.danger, fontSize: 14, flex: 1, lineHeight: 20 },

  // Empty state & loading
  empty: { alignItems: 'center', paddingVertical: 28 },
  emptyIcon: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  emptyTitle: { color: colors.ink, fontSize: 18, fontWeight: '800' },
  emptyText: { color: colors.muted, fontSize: 14, marginTop: 6, textAlign: 'center', maxWidth: 280, lineHeight: 20 },
  loadingBox: { alignItems: 'center', paddingVertical: 14 },
  loadingText: { color: colors.muted, fontSize: 14, marginTop: 8, fontWeight: '600' },

  // Peringatan (izin ditolak / GPS mati)
  alert: { marginTop: 16, backgroundColor: '#FFF1EA', borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.accentSoft },
  alertRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  alertIcon: { marginRight: 10, marginTop: 1 },

  // Kartu
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: 14, marginTop: 8, borderWidth: 1, borderColor: colors.line, ...shadow.card },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  rowText: { flex: 1 },
  label: { color: colors.muted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  value: { color: colors.ink, fontSize: 16, fontWeight: '700', marginTop: 2 },
  badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: radius.pill, marginLeft: 10 },
  badgeText: { fontSize: 12, fontWeight: '800' },

  // [NEW] Judul kecil di atas daftar & catatan jarak jauh
  sectionLabel: { color: colors.muted, fontSize: 12, fontWeight: '800', letterSpacing: 1, marginTop: 24, marginBottom: 10 },
  notice: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: colors.tealSoft, borderRadius: radius.md, padding: 14, marginTop: 16 },
  noticeText: { color: colors.deep, fontSize: 13, lineHeight: 19, flex: 1 },
  pressed: { opacity: 0.92, transform: [{ scale: 0.985 }] },

  // Kartu kota terdekat (#1)
  nearestCard: { backgroundColor: colors.card, borderRadius: radius.lg, marginBottom: 12, ...shadow.card },
  nearestInner: { borderRadius: radius.lg, overflow: 'hidden' },
  nearestImage: { height: 190, justifyContent: 'flex-end', padding: 16 },
  bestPill: { position: 'absolute', top: 14, left: 14, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.92)', paddingVertical: 5, paddingHorizontal: 10, borderRadius: radius.pill, gap: 5 },
  bestPillText: { color: colors.accentDark, fontSize: 11, fontWeight: '800', letterSpacing: 0.8 },
  nearestName: { color: colors.white, fontSize: 30, fontWeight: '800' },
  nearestSub: { color: colors.white, opacity: 0.92, fontSize: 14, fontWeight: '600', marginTop: 2 },
  nearestBody: { padding: 16 },
  nearestDesc: { color: colors.muted, fontSize: 14, lineHeight: 20, marginBottom: 14 },

  // Baris kota #2 dan #3
  rowCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.lg, padding: 10, marginBottom: 10, ...shadow.card },
  rowThumb: { width: 64, height: 64, borderRadius: radius.md },
  rankBadge: { position: 'absolute', top: 4, left: 4, width: 22, height: 22, borderRadius: 11, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  rankText: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  rowInfo: { flex: 1, marginHorizontal: 12 },
  rowCity: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  rowMeta: { color: colors.deep, fontSize: 13, fontWeight: '600', marginTop: 2 },
  rowRegion: { color: colors.muted, fontSize: 12, marginTop: 2 },

  // Detail lokasi (bisa dibuka/tutup)
  detailsToggle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 },
  detailsToggleText: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  detailsRight: { flexDirection: 'row', alignItems: 'center' },
  detailsBody: { marginTop: 12 },
});
