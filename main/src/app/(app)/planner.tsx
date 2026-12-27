// [IDRIS] Halaman form (route "/planner"): user memilih kota, kategori, hari, traveler, tanggal, budget.
// Modul 2: useState untuk menyimpan pilihan, useEffect untuk bereaksi pada perubahan,
// router.push() ke /result dan router.back() untuk kembali.
// [UI v3] Lebih ringkas: 5 langkah (hari + traveler digabung), kota & chip cepat = satu baris geser,
// Stepper dipakai ulang, bar bawah menempel (ringkasan + tombol Generate).
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import BottomBar from '../../components/BottomBar';
import BudgetField from '../../components/BudgetField';
import Chip from '../../components/Chip';
import DatePickerField from '../../components/DatePickerField';
import FormSection from '../../components/FormSection';
import PrimaryButton from '../../components/PrimaryButton';
import SegmentedControl from '../../components/SegmentedControl';
import Stepper from '../../components/Stepper';
import { categories } from '../../data/categories';
import { categoryIcons } from '../../data/categoryIcons';
import { destinations } from '../../data/destinations';
import { planner } from '../../styles/planner.styles';
import { formatDateShort } from '../../utils/date';
import { formatRupiah } from '../../utils/format';
import { colors } from '../../styles/theme';

const dayOptions = [1, 2, 3, 4, 5];
const LONG_TRIP = 6; // nilai tombol "5+" = mulai dari 6 hari
const MAX_DAYS = 30;

export default function PlannerScreen() {
  const router = useRouter();
  // useLocalSearchParams: membaca data kiriman dari router.push (params)
  const { city: cityParam } = useLocalSearchParams<{ city?: string }>();

  // useState: setiap pilihan user disimpan di state
  const [city, setCity] = useState<string>(cityParam ?? 'Bali');
  const [selected, setSelected] = useState<string[]>([]);
  const [days, setDays] = useState<number>(2);
  const [travelers, setTravelers] = useState<number>(2);
  const [startDate, setStartDate] = useState<string>(''); // '' = belum dipilih
  const [budget, setBudget] = useState<string>(''); // total budget (angka saja), '' = tanpa batas
  const [error, setError] = useState<string>('');
  const [errorField, setErrorField] = useState<'category' | 'date' | ''>('');
  const [query, setQuery] = useState<string>(''); // teks pencarian kota

  // useEffect #1: kalau kota dari halaman sebelumnya berubah, ikuti
  useEffect(() => {
    if (cityParam) {
      setCity(cityParam);
    }
  }, [cityParam]);

  // useEffect #2: pesan error hilang otomatis begitu user melengkapi kategori / tanggal
  useEffect(() => {
    if ((errorField === 'category' && selected.length > 0) || (errorField === 'date' && startDate !== '')) {
      setError('');
      setErrorField('');
    }
  }, [selected, startDate, errorField]);

  // Pilih / batalkan kategori (boleh lebih dari satu)
  const toggleCategory = (id: string) => {
    setSelected(selected.includes(id) ? selected.filter((c) => c !== id) : [...selected, id]);
  };

  // Saring kota: cocok di nama / wilayah. Kota yang sedang dipilih selalu ikut tampil.
  const q = query.trim().toLowerCase();
  const matches = (d: { name: string; region: string }) => d.name.toLowerCase().includes(q) || d.region.toLowerCase().includes(q);
  const visibleCities = destinations.filter((d) => q === '' || matches(d) || d.name === city);
  const noMatch = q !== '' && !destinations.some(matches);

  const handleGenerate = () => {
    if (selected.length === 0) {
      setError('Pick at least one category first.');
      setErrorField('category');
      return;
    }
    if (startDate === '') {
      setError('Choose your departure date first.');
      setErrorField('date');
      return;
    }
    // params hanya boleh string, jadi angka & array diubah dulu
    router.push({
      pathname: '/result',
      params: { city, days: String(days), travelers: String(travelers), categories: selected.join(','), startDate, budget },
    });
  };

  const summary = [
    city,
    startDate ? formatDateShort(startDate) : '',
    days + (days === 1 ? ' day' : ' days'),
    travelers + (travelers === 1 ? ' traveler' : ' travelers'),
    selected.length + (selected.length === 1 ? ' category' : ' categories'),
    budget !== '' ? formatRupiah(Number(budget)) : '',
  ]
    .filter((x) => x !== '')
    .join(' · ');

  return (
    <View style={planner.page}>
      <ScrollView contentContainerStyle={planner.content} keyboardShouldPersistTaps="handled">
        <FormSection step={1} title="Where are you going?" hint={destinations.length + ' destinations. Swipe or search.'}>
          <View style={planner.searchBox}>
            <Ionicons name="search" size={18} color={colors.muted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search city or region"
              placeholderTextColor={colors.muted}
              style={planner.searchInput}
              accessibilityLabel="Search destination"
              returnKeyType="search"
              autoCorrect={false}
            />
            {query !== '' && (
              <Pressable accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={10} onPress={() => setQuery('')}>
                <Ionicons name="close-circle" size={20} color={colors.muted} />
              </Pressable>
            )}
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={planner.hScroll} keyboardShouldPersistTaps="handled">
            {visibleCities.map((d) => (
              <Chip key={d.id} label={d.name} icon="location" selected={city === d.name} onPress={() => setCity(d.name)} />
            ))}
          </ScrollView>
          {noMatch && <Text style={planner.noResult}>No other city matches “{query}”.</Text>}
        </FormSection>

        <FormSection
          step={2}
          title="What kind of holiday?"
          hint={errorField === 'category' ? 'Pick at least one — tap any below.' : 'You can pick more than one.'}
          hintIsError={errorField === 'category'}
        >
          <View style={planner.chipWrap}>
            {categories.map((c) => (
              <Chip key={c.id} compact label={c.label} icon={categoryIcons[c.id]} selected={selected.includes(c.id)} onPress={() => toggleCategory(c.id)} />
            ))}
          </View>
        </FormSection>

        <FormSection step={3} title="How long & who's going?" hint="Trip length and number of travelers.">
          <View style={planner.card}>
            <Text style={planner.fieldLabel}>DAYS</Text>
            <SegmentedControl
              options={[...dayOptions.map((d) => ({ label: d + (d === 1 ? ' Day' : ' Days'), value: d })), { label: '5+ days', value: LONG_TRIP, short: '5+' }]}
              value={days > 5 ? LONG_TRIP : days}
              onChange={(v) => setDays(v === LONG_TRIP ? Math.max(days, LONG_TRIP) : v)}
            />
            {days > 5 && (
              <View style={{ marginTop: 12 }}>
                <Stepper label="Trip length" unit={'6 to ' + MAX_DAYS + ' days'} value={days} min={LONG_TRIP} max={MAX_DAYS} onChange={setDays} />
              </View>
            )}
            <View style={planner.divider} />
            <Stepper label="Travelers" unit="1 to 10 people" value={travelers} min={1} max={10} onChange={setTravelers} />
          </View>
        </FormSection>

        <FormSection
          step={4}
          title="When do you want to go?"
          hint={errorField === 'date' ? 'Pick a departure date below.' : "We'll remind you 3 days before you leave."}
          hintIsError={errorField === 'date'}
        >
          <DatePickerField value={startDate} days={days} onChange={setStartDate} />
        </FormSection>

        <FormSection step={5} title="What's your budget?" hint="Optional. We pick places that fit your total budget.">
          <BudgetField value={budget} days={days} travelers={travelers} onChange={setBudget} />
        </FormSection>
      </ScrollView>

      {/* Bar bawah: selalu terlihat. Error juga tampil di sini supaya tidak terlewat. */}
      <BottomBar>
        <Text style={planner.barSummary} numberOfLines={2}>
          {summary}
        </Text>
        {error !== '' && <Text style={planner.error}>{error}</Text>}
        <PrimaryButton label="Generate My Itinerary" icon="sparkles" onPress={handleGenerate} />
      </BottomBar>
    </View>
  );
}
