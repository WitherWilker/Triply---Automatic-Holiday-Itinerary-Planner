// [NEW] External styles: kolom budget di planner.
import { StyleSheet } from 'react-native';
import { colors, radius } from './theme';

export const budgetStyles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, padding: 10 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bg, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.line, paddingHorizontal: 14, minHeight: 48, marginBottom: 8 },
  inputRowFocus: { borderColor: colors.deep },
  prefix: { color: colors.deep, fontSize: 18, fontWeight: '800', marginRight: 8 },
  input: { flex: 1, color: colors.ink, fontSize: 18, fontWeight: '800', paddingVertical: 10 },
  chipRow: { paddingRight: 10 },
  caption: { color: colors.muted, fontSize: 12, marginTop: 2, lineHeight: 18 },
  captionWarn: { color: colors.warning, fontWeight: '700' },
});
