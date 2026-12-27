// [IDRIS] Halaman login & daftar (route "/login"). Codelab 3.
// Satu form dipakai dua mode: isRegistering true = Daftar, false = Masuk.
// Setelah berhasil, route guard di app/_layout.tsx otomatis memindahkan user ke halaman utama.
import { useState } from 'react';
import { ActivityIndicator, ImageBackground, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import { destinations } from '../../data/destinations';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import { auth } from '../../styles/auth.styles';
import { colors } from '../../styles/theme';
import { validateAuthForm } from '../../utils/validation';

export default function LoginScreen() {
  // useState: semua isian form + status disimpan di state
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(true);

  const showMessage = (text: string, error: boolean) => {
    setMessage(text);
    setIsError(error);
  };

  // Mesin utama: dipanggil saat tombol utama ditekan
  const handleAuth = async () => {
    if (loading) {
      return; // cegah klik ganda
    }
    if (!isSupabaseConfigured) {
      showMessage('Supabase is not configured. Fill in the .env file first.', true);
      return;
    }

    // Bersihkan input: trim() menghapus spasi di awal/akhir
    const cleanEmail = email.trim();
    const cleanUsername = username.trim();

    // Validasi dulu sebelum kirim ke server
    const problem = validateAuthForm(cleanEmail, password, cleanUsername, isRegistering);
    if (problem !== '') {
      showMessage(problem, true);
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      if (isRegistering) {
        // DAFTAR: username dikirim sebagai metadata
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password: password,
          options: { data: { username: cleanUsername } },
        });
        if (error) {
          showMessage(error.message, true);
        } else if (data.session) {
          showMessage('Registration successful!', false); // langsung login
        } else {
          showMessage('Registration successful! Check your email to confirm.', false);
        }
      } else {
        // MASUK
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: password,
        });
        if (error) {
          showMessage(error.message, true);
        }
        // kalau berhasil: onAuthStateChange di AuthContext jalan -> guard pindah halaman
      }
    } catch (e) {
      // Error jaringan dll: app tidak boleh crash
      showMessage('Something went wrong. Check your connection.', true);
    }

    setLoading(false);
  };

  // Ganti mode Daftar <-> Masuk
  const switchMode = () => {
    setIsRegistering(!isRegistering);
    setMessage('');
  };

  return (
    // [UI] Latar foto destinasi + lapisan gelap, kartu form di tengah
    <ImageBackground source={{ uri: destinations[1].image }} style={auth.page}>
      <View style={auth.overlay}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={auth.content} keyboardShouldPersistTaps="handled">
            <View style={auth.header}>
              <Text style={auth.logo}>Triply</Text>
              <Text style={auth.tagline}>Plan Less. Travel More.</Text>
            </View>

            <View style={auth.card}>
              <Text style={auth.title}>{isRegistering ? 'Create account' : 'Welcome back'}</Text>

              {/* Username hanya muncul saat mode Daftar */}
              {isRegistering && (
                <FormInput
                  label="Username"
                  icon="person"
                  placeholder="e.g. traveler01"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              )}

              <FormInput
                label="Email"
                icon="mail"
                placeholder="you@email.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />

              <FormInput
                label="Password"
                icon="lock-closed"
                placeholder="Min. 6 characters"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
              />

              {message !== '' && <Text style={isError ? auth.message : auth.messageSuccess}>{message}</Text>}

              {/* Saat loading: tombol diganti spinner supaya tidak bisa ditekan lagi */}
              {loading ? (
                <ActivityIndicator style={auth.loader} size="large" color={colors.accent} />
              ) : (
                <PrimaryButton label={isRegistering ? 'Sign up' : 'Sign in'} onPress={handleAuth} />
              )}

              <Pressable onPress={switchMode}>
                <Text style={auth.switchText}>
                  {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
                  <Text style={auth.switchLink}>{isRegistering ? 'Sign in' : 'Sign up'}</Text>
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  );
}
