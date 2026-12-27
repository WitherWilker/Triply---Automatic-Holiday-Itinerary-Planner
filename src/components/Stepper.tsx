// [NEW] Stepper − / + dipakai ulang untuk jumlah hari (5+) dan traveler.
import { Pressable, Text, View } from 'react-native';
import { planner } from '../styles/planner.styles';

type Props = {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void; // callback ke halaman induk
};

export default function Stepper({ label, unit, value, min, max, onChange }: Props) {
  const atMin = value <= min;
  const atMax = value >= max;
  return (
    <View style={planner.stepRow}>
      <View style={planner.stepInfo}>
        <Text style={planner.stepLabel}>{label}</Text>
        <Text style={planner.stepUnit}>{unit}</Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={'Decrease ' + label.toLowerCase()} disabled={atMin} onPress={() => onChange(value - 1)} style={[planner.stepBtn, atMin && planner.stepBtnOff]}>
        <Text style={planner.stepBtnText}>−</Text>
      </Pressable>
      <Text style={planner.stepValue}>{value}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={'Increase ' + label.toLowerCase()} disabled={atMax} onPress={() => onChange(value + 1)} style={[planner.stepBtn, atMax && planner.stepBtnOff]}>
        <Text style={planner.stepBtnText}>+</Text>
      </Pressable>
    </View>
  );
}
