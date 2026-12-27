// [ARIF] External styles: halaman utama, hero, kartu destinasi, tombol.
// [UI] Hero lebih pendek, aksi cepat, kartu destinasi 1 ketukan, tombol dengan efek tekan.
import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from './theme';

export const landing = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  pressed: { opacity: 0.9, transform: [{ scale: 0.97 }] },

  // Hero
  hero: { height: 420, backgroundColor: colors.deep, overflow: 'hidden' },
  heroContent: { flex: 1, paddingHorizontal: 22, paddingBottom: 56, justifyContent: 'space-between' },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: colors.white, fontSize: 24, fontWeight: '800' },
  greeting: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 8, paddingHorizontal: 12, borderRadius: radius.pill, maxWidth: '60%', minHeight: 40 },
  greetingText: { color: colors.white, fontSize: 13, fontWeight: '700', marginLeft: 6, flexShrink: 1 },
  heroCity: { color: colors.white, fontSize: 18, fontWeight: '700', marginBottom: 6 },
  heroTitle: { color: colors.white, fontSize: 38, fontWeight: '800', lineHeight: 42 },
  heroText: { color: colors.white, opacity: 0.92, fontSize: 15, lineHeight: 22, marginTop: 8, marginBottom: 16 },
  dots: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  dot: { height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.5)', marginRight: 6 },
  dotActive: { width: 22, backgroundColor: colors.white },
  dotIdle: { width: 8 },

  // Aksi cepat (menimpa bagian bawah hero)
  quickWrap: { flexDirection: 'row', gap: 10, paddingHorizontal: 22, marginTop: -36 },
  quickTile: { flex: 1, backgroundColor: colors.card, borderRadius: radius.lg, paddingVertical: 14, alignItems: 'center', minHeight: 88, ...shadow.card },
  quickIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  quickLabel: { color: colors.ink, fontSize: 12, fontWeight: '700' },

  // Section
  section: { paddingHorizontal: 22, paddingTop: 32 },
  sectionHeader: { paddingHorizontal: 22, paddingTop: 32 },
  sectionTitle: { color: colors.ink, fontSize: 24, fontWeight: '800' },
  sectionSubtitle: { color: colors.muted, fontSize: 14, marginTop: 4, marginBottom: 16 },
  listContent: { paddingHorizontal: 22, paddingBottom: 10 },
  regionRow: { paddingHorizontal: 22, paddingBottom: 14 },
  emptyList: { marginHorizontal: 22, padding: 18, borderRadius: radius.md, backgroundColor: colors.card, alignItems: 'center' },
  emptyListText: { color: colors.muted, fontSize: 14, textAlign: 'center' },

  // Kartu destinasi (seluruh kartu bisa ditekan)
  destCard: { width: 280, marginRight: 14, borderRadius: radius.lg, backgroundColor: colors.card, ...shadow.card },
  destInner: { borderRadius: radius.lg, overflow: 'hidden' },
  destImageWrap: { height: 170, backgroundColor: colors.deep, justifyContent: 'flex-end' },
  destImage: { ...StyleSheet.absoluteFill },
  destRegion: { position: 'absolute', top: 12, left: 12, backgroundColor: 'rgba(255,255,255,0.88)', paddingVertical: 4, paddingHorizontal: 10, borderRadius: radius.pill },
  destRegionText: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  destName: { color: colors.white, fontSize: 22, fontWeight: '800', padding: 14 },
  destBody: { padding: 14, flexDirection: 'row', alignItems: 'center' },
  destDesc: { flex: 1, color: colors.muted, fontSize: 13, lineHeight: 18, marginRight: 10 },
  destArrow: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.accentDark, alignItems: 'center', justifyContent: 'center' },

  // Tombol
  buttonPrimary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accentDark, paddingVertical: 14, paddingHorizontal: 24, borderRadius: radius.pill, minHeight: 48 },
  buttonOutline: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.ink, paddingVertical: 12, paddingHorizontal: 20, borderRadius: radius.pill, minHeight: 48 },
  buttonLight: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white, paddingVertical: 12, paddingHorizontal: 20, borderRadius: radius.pill, minHeight: 48 },
  buttonCompact: { paddingHorizontal: 14 },
  buttonTextLight: { color: colors.white, fontSize: 16, fontWeight: '700' },
  buttonTextDark: { color: colors.ink, fontSize: 15, fontWeight: '700' },

  // Bagian bawah halaman
  bottomSpace: { height: 40 },
});
