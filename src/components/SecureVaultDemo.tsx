// [IDRIS] Codelab 1: demo brankas token. Simpan / Ambil / Hapus token lewat SecureStore.
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { deleteAuthToken, getAuthToken, saveAuthToken, storageLabel } from '../services/secureStorage';
import { auth } from '../styles/auth.styles';
import { colors } from '../styles/theme';
import PrimaryButton from './PrimaryButton';

export default function SecureVaultDemo() {
  const [token, setToken] = useState<string>('');
  const [vaultValue, setVaultValue] = useState<string>('');
  const [status, setStatus] = useState<string>('Vault is idle.');

  const handleSave = async () => {
    if (token.trim() === '') {
      setStatus('Type a token first.');
      return;
    }
    await saveAuthToken(token.trim());
    setToken('');
    setStatus('Token saved securely.');
  };

  const handleLoad = async () => {
    const saved = await getAuthToken();
    if (saved === null) {
      setVaultValue('');
      setStatus('No token found in storage.');
    } else {
      setVaultValue(saved);
      setStatus('Token loaded from storage.');
    }
  };

  const handleWipe = async () => {
    await deleteAuthToken();
    setVaultValue('');
    setStatus('Token wiped from storage.');
  };

  return (
    <View>
      <Text style={auth.hint}>Platform: {storageLabel}</Text>
      <TextInput
        style={auth.input}
        placeholder="Enter a demo token..."
        placeholderTextColor={colors.muted}
        value={token}
        onChangeText={setToken}
        autoCapitalize="none"
      />
      <View style={auth.gap} />
      <PrimaryButton label="Save Token" onPress={handleSave} />
      <View style={auth.gap} />
      <PrimaryButton label="Load Token" variant="outline" onPress={handleLoad} />
      <View style={auth.gap} />
      <PrimaryButton label="Wipe Token" variant="outline" onPress={handleWipe} />
      <Text style={auth.hint}>{status}</Text>
      {vaultValue !== '' && <Text style={auth.vaultValue}>Vault value: {vaultValue}</Text>}
    </View>
  );
}
