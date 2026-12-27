// [ADI] Validasi form login/daftar. Return '' kalau valid, selain itu pesan error.
export function validateAuthForm(email: string, password: string, username: string, isRegistering: boolean): string {
  if (!email.includes('@') || !email.includes('.')) {
    return 'Enter a valid email address.';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  if (isRegistering && username.length < 3) {
    return 'Username must be at least 3 characters.';
  }
  return '';
}
