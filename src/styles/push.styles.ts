// [IDRIS] External styles: halaman Notifications (Modul 6). Kartu & judul memakai device.styles.
import { StyleSheet } from 'react-native';
import { colors, radius } from './theme';

export const push = StyleSheet.create({
  // Kotak token (teks monospace, bisa dipilih)
  tokenBox: { backgroundColor: colors.tealSoft, borderRadius: radius.sm, padding: 12, marginBottom: 12 },
  tokenLabel: { color: colors.muted, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 6 },
  tokenText: { color: colors.deep, fontSize: 13, fontFamily: 'monospace', lineHeight: 19 },
  tokenEmpty: { color: colors.muted, fontSize: 14, fontStyle: 'italic' },
  // Jarak antar tombol dalam satu kartu
  buttonGap: { marginTop: 10 },
  // Pesan status (hasil terakhir)
  statusBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: colors.accentSoft, borderRadius: radius.md, padding: 14, marginTop: 16 },
  statusText: { color: colors.ink, fontSize: 13, lineHeight: 19, flex: 1, marginLeft: 10 },
  cardTitle: { color: colors.ink, fontSize: 16, fontWeight: '800', marginBottom: 4 },
  cardHint: { color: colors.muted, fontSize: 13, lineHeight: 19, marginBottom: 12 },
});
