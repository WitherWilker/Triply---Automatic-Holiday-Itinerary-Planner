// [IDRIS] External styles: halaman login/daftar dan demo vault.
// [UI] Latar foto + kartu berbayang, input dengan ikon & tombol lihat password.
import { StyleSheet } from 'react-native';
import { colors, radius, shadow } from './theme';

export const auth = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.deep },
  overlay: { flex: 1, backgroundColor: 'rgba(8,20,26,0.62)' },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 22 },
  header: { alignItems: 'center', marginBottom: 20 },
  logo: { color: colors.white, fontSize: 40, fontWeight: '800' },
  tagline: { color: colors.white, opacity: 0.9, fontSize: 15, marginTop: 4 },
  card: { width: '100%', maxWidth: 420, backgroundColor: colors.card, borderRadius: radius.lg, padding: 22, ...shadow.card },
  title: { color: colors.ink, fontSize: 24, fontWeight: '800', textAlign: 'center', marginBottom: 20 },
  field: { marginBottom: 14 },
  label: { color: colors.ink, fontSize: 13, fontWeight: '700', marginBottom: 6 },

  // Input dasar (juga dipakai SecureVaultDemo)
  input: { borderWidth: 1.5, borderColor: colors.line, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14, fontSize: 16, color: colors.ink, backgroundColor: colors.bg },

  // Input dengan ikon (FormInput)
  inputWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: colors.line, borderRadius: 12, backgroundColor: colors.bg, paddingHorizontal: 12, minHeight: 50 },
  inputWrapFocus: { borderColor: colors.accentDark, backgroundColor: colors.white },
  inputIcon: { marginRight: 8 },
  inputBare: { flex: 1, fontSize: 16, color: colors.ink, paddingVertical: 12 },
  eye: { padding: 8, marginRight: -8 },

  message: { color: colors.danger, fontSize: 14, marginBottom: 12 },
  messageSuccess: { color: colors.success, fontSize: 14, marginBottom: 12 },
  switchText: { color: colors.muted, fontSize: 14, textAlign: 'center', marginTop: 18, paddingVertical: 6 },
  switchLink: { color: colors.accentDark, fontWeight: '700' },
  loader: { paddingVertical: 14 },
  hint: { color: colors.muted, fontSize: 13, marginVertical: 10 },
  gap: { height: 10 },
  vaultValue: { color: colors.ink, fontSize: 14, fontWeight: '700' },
});