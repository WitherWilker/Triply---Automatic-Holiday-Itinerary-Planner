// [NEW] Pemilih tanggal berangkat (kalender buatan sendiri, tanpa library tambahan).
// Tanggal yang sudah lewat tidak bisa dipilih. Nilai = teks "YYYY-MM-DD" ('' = belum dipilih).
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { dateStyles as s } from '../styles/date.styles';
import { colors } from '../styles/theme';
import { addDays, formatDateLong, formatDateRange, monthName, parseISODate, toISODate, todayISO } from '../utils/date';
import Chip from './Chip';

type Props = {
  value: string;
  days?: number; // [NEW] lama trip: tanggal berangkat sampai pulang diberi pita bergaris
  onChange: (iso: string) => void; // callback ke halaman induk
};

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const QUICK = [
  { label: 'Tomorrow', offset: 1 },
  { label: 'In 3 days', offset: 3 },
  { label: 'Next week', offset: 7 },
  { label: 'In 2 weeks', offset: 14 },
];

const STRIPES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

// [NEW] Pita satu hari dalam rentang trip. Awal = mulai dari tengah sel, akhir = berhenti di tengah sel.
function RangeBand({ isStart, isEnd, col }: { isStart: boolean; isEnd: boolean; col: number }) {
  return (
    <View
      pointerEvents="none"
      style={[s.band, isStart && s.bandStart, isEnd && s.bandEnd, !isStart && col === 0 && s.bandRowStart, !isEnd && col === 6 && s.bandRowEnd]}
    >
      {STRIPES.map((i) => (
        <View key={i} style={[s.stripe, { left: i * 10 - 20 }]} />
      ))}
    </View>
  );
}

export default function DatePickerField({ value, days = 1, onChange }: Props) {
  const today = todayISO();
  const endIso = value ? addDays(value, days - 1) : ''; // tanggal terakhir trip
  const startMonth = parseISODate(value || today); // kalender dibuka di bulan tanggal terpilih
  const [year, setYear] = useState<number>(startMonth.getFullYear());
  const [month, setMonth] = useState<number>(startMonth.getMonth());

  const nowDate = parseISODate(today);
  const canGoBack = year > nowDate.getFullYear() || month > nowDate.getMonth();

  const goMonth = (delta: number) => {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  };

  const pick = (iso: string) => {
    onChange(iso);
    const d = parseISODate(iso);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  };

  // Susun sel kalender: kosong dulu (supaya hari 1 jatuh di kolom yang benar), lalu tanggal 1..akhir bulan
  const offset = (new Date(year, month, 1).getDay() + 6) % 7; // Senin = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < offset; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }

  return (
    <View style={s.card}>
      <View style={s.selectedBox}>
        <Ionicons name="calendar" size={20} color={colors.deep} />
        <View style={s.selectedBody}>
          <Text style={s.selectedText}>{value ? formatDateLong(value) : 'No date selected yet'}</Text>
          {value !== '' && days > 1 && (
            <Text style={s.selectedSub}>
              {formatDateRange(value, days)} · {days} days
            </Text>
          )}
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.quickRow}>
        {QUICK.map((q) => (
          <Chip key={q.label} compact label={q.label} selected={value === addDays(today, q.offset)} onPress={() => pick(addDays(today, q.offset))} />
        ))}
      </ScrollView>

      <View style={s.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Previous month" disabled={!canGoBack} onPress={() => goMonth(-1)} style={[s.navButton, !canGoBack && s.navDisabled]}>
          <Ionicons name="chevron-back" size={22} color={colors.ink} />
        </Pressable>
        <Text style={s.monthText}>
          {monthName(month)} {year}
        </Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Next month" onPress={() => goMonth(1)} style={s.navButton}>
          <Ionicons name="chevron-forward" size={22} color={colors.ink} />
        </Pressable>
      </View>

      <View style={s.weekRow}>
        {WEEK.map((w) => (
          <Text key={w} style={s.weekDay}>
            {w}
          </Text>
        ))}
      </View>

      <View style={s.grid}>
        {cells.map((day, i) => {
          if (day === null) {
            return <View key={'e' + i} style={s.cell} />;
          }
          const iso = toISODate(new Date(year, month, day));
          const isPast = iso < today; // teks YYYY-MM-DD bisa dibandingkan langsung
          const isSelected = iso === value;
          const inRange = value !== '' && days > 1 && iso >= value && iso <= endIso;
          const isEndDay = days > 1 && iso === endIso;
          return (
            <View key={iso} style={s.cell}>
              {inRange && <RangeBand isStart={iso === value} isEnd={isEndDay} col={i % 7} />}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={formatDateLong(iso) + (inRange && !isSelected ? ' (part of your trip)' : '')}
                accessibilityState={{ selected: isSelected, disabled: isPast }}
                disabled={isPast}
                onPress={() => pick(iso)}
                style={[s.dayCircle, iso === today && s.dayToday, (isSelected || isEndDay) && s.daySelected]}
              >
                <Text style={[s.dayText, isPast && s.dayTextDisabled, inRange && s.dayTextInRange, (isSelected || isEndDay) && s.dayTextSelected]}>{day}</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}
