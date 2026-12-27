// [IDRIS] Ringkasan trip (kota, hari, traveler, kategori, estimasi biaya).
// [NEW] Kalau user mengisi budget: tampil rincian budget, sisa, dan status.
import { Text, View } from 'react-native';
import { DAILY_LIVING_PER_PERSON, getBudgetReport } from '../algorithms/generateItinerary';
import { trip } from '../styles/trip.styles';
import { TripPreferences } from '../types';
import { formatDateRange } from '../utils/date';
import { formatRupiah } from '../utils/format';

type Props = {
  prefs: TripPreferences;
  totalPerPerson: number;
};

export default function TripSummary({ prefs, totalPerPerson }: Props) {
  const totalAll = totalPerPerson * prefs.travelers;
  const report = getBudgetReport(totalPerPerson, prefs);

  let statusText = '';
  if (report) {
    if (report.status === 'over') {
      statusText = 'Over budget by ' + formatRupiah(-report.remaining) + '. Showing free places only. Try fewer days or a bigger budget.';
    } else if (report.status === 'tight') {
      statusText = 'Tight budget. Only ' + formatRupiah(report.remaining) + ' left.';
    } else {
      statusText = 'Within budget. ' + formatRupiah(report.remaining) + ' left.';
    }
  }

  return (
    <View style={trip.summaryCard}>
      <Text style={trip.summaryTitle}>
        {prefs.city} · {prefs.days} {prefs.days === 1 ? 'Day' : 'Days'}
      </Text>
      <Text style={trip.summaryText}>{prefs.travelers} travelers</Text>
      {prefs.startDate && <Text style={trip.summaryText}>{formatDateRange(prefs.startDate, prefs.days)}</Text>}

      <View style={trip.chipRow}>
        {prefs.categories.map((c) => (
          <View key={c} style={trip.chip}>
            <Text style={trip.chipText}>{c}</Text>
          </View>
        ))}
      </View>

      <View style={trip.costBox}>
        <Text style={trip.costLabel}>Attraction tickets (per person)</Text>
        <Text style={trip.costValue}>{formatRupiah(totalPerPerson)}</Text>
        <Text style={[trip.costLabel, { marginTop: 6 }]}>For {prefs.travelers} travelers: {formatRupiah(totalAll)}</Text>
      </View>

      {report && (
        <View style={trip.costBox}>
          <View style={trip.budgetLine}>
            <Text style={trip.costLabel}>Your budget</Text>
            <Text style={trip.costLabel}>{formatRupiah(report.budget)}</Text>
          </View>
          <View style={trip.budgetLine}>
            <Text style={trip.costLabel}>Tickets</Text>
            <Text style={trip.costLabel}>{formatRupiah(report.tickets)}</Text>
          </View>
          <View style={trip.budgetLine}>
            <Text style={trip.costLabel}>Food & transport (est.)</Text>
            <Text style={trip.costLabel}>{formatRupiah(report.living)}</Text>
          </View>
          <Text style={trip.budgetStatus}>{statusText}</Text>
          <Text style={trip.budgetNote}>
            Food & transport estimated at {formatRupiah(DAILY_LIVING_PER_PERSON)} per person per day. Hotel and flights are not included.
          </Text>
        </View>
      )}
    </View>
  );
}
