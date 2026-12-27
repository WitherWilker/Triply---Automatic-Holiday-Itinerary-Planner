// [NEW] Kolom budget trip: user mengetik sendiri (angka saja) atau pilih nominal cepat.
// Nilai = teks angka tanpa titik, contoh "2500000" ('' = tanpa batas budget).
import { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { DAILY_LIVING_PER_PERSON } from '../algorithms/generateItinerary';
import { budgetStyles as s } from '../styles/budget.styles';
import { colors } from '../styles/theme';
import { formatRupiah } from '../utils/format';
import Chip from './Chip';

type Props = {
  value: string;
  days: number;
  travelers: number;
  onChange: (digits: string) => void; // callback ke halaman induk
};

const QUICK = [1000000, 2500000, 5000000, 10000000];

// "2500000" -> "2.500.000"
const withDots = (digits: string): string => digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export default function BudgetField({ value, days, travelers, onChange }: Props) {
  const [focused, setFocused] = useState<boolean>(false);
  const amount = value === '' ? 0 : Number(value);
  const perPerson = amount / travelers;
  const minNeeded = DAILY_LIVING_PER_PERSON * days;
  const tooLow = amount > 0 && perPerson < minNeeded;

  return (
    <View style={s.card}>
      <View style={[s.inputRow, focused && s.inputRowFocus]}>
        <Text style={s.prefix}>Rp</Text>
        <TextInput
          value={withDots(value)}
          onChangeText={(t) => onChange(t.replace(/\D/g, '').replace(/^0+/, '').slice(0, 11))}
          placeholder="No limit"
          placeholderTextColor={colors.muted}
          keyboardType="number-pad"
          style={s.input}
          accessibilityLabel="Total trip budget in rupiah"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chipRow}>
        <Chip compact label="No limit" selected={value === ''} onPress={() => onChange('')} />
        {QUICK.map((q) => (
          <Chip key={q} compact label={formatRupiah(q)} selected={amount === q} onPress={() => onChange(String(q))} />
        ))}
      </ScrollView>

      {amount > 0 && (
        <Text style={[s.caption, tooLow && s.captionWarn]}>
          {tooLow
            ? 'Below the estimated food & transport (' + formatRupiah(minNeeded) + ' per person for ' + days + (days === 1 ? ' day' : ' days') + '). We will only suggest free places.'
            : '≈ ' + formatRupiah(Math.round(perPerson)) + ' per person · ≈ ' + formatRupiah(Math.round(perPerson / days)) + ' per person per day'}
        </Text>
      )}
    </View>
  );
}
