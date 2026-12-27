// [NEW] External styles: kalender pemilih tanggal di planner.
import { StyleSheet } from 'react-native';
import { colors, radius } from './theme';

export const dateStyles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, padding: 10 },
  selectedBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.tealSoft, borderRadius: radius.md, padding: 10, marginBottom: 8 },
  selectedText: { color: colors.deep, fontSize: 15, fontWeight: '800' },
  selectedSub: { color: colors.deep, fontSize: 12, fontWeight: '600', marginTop: 2, opacity: 0.8 },
  selectedBody: { marginLeft: 8, flex: 1 },
  quickRow: { paddingRight: 10, marginBottom: 4 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  navButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  navDisabled: { opacity: 0.3 },
  monthText: { color: colors.ink, fontSize: 16, fontWeight: '800' },
  weekRow: { flexDirection: 'row' },
  weekDay: { width: '14.2857%', textAlign: 'center', color: colors.muted, fontSize: 12, fontWeight: '700', paddingVertical: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '14.2857%', height: 40, alignItems: 'center', justifyContent: 'center' },
  dayCircle: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  dayToday: { borderWidth: 1.5, borderColor: colors.deep },
  daySelected: { backgroundColor: colors.deep },
  dayText: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  dayTextInRange: { color: colors.deep, fontWeight: '800' },
  // [NEW] Pita rentang tanggal trip: latar teal lembut + garis diagonal (efek watermark bergaris)
  band: { position: 'absolute', top: 3, bottom: 3, left: 0, right: 0, backgroundColor: colors.tealSoft, overflow: 'hidden' },
  bandStart: { left: '50%' },
  bandEnd: { right: '50%' },
  bandRowStart: { borderTopLeftRadius: 17, borderBottomLeftRadius: 17 },
  bandRowEnd: { borderTopRightRadius: 17, borderBottomRightRadius: 17 },
  stripe: { position: 'absolute', top: -20, width: 2, height: 90, backgroundColor: 'rgba(15,76,92,0.2)', transform: [{ rotate: '45deg' }] },
  dayTextDisabled: { color: colors.line },
  dayTextSelected: { color: colors.white, fontWeight: '800' },
});
