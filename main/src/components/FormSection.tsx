// [UI] Satu bagian form bernomor (judul + petunjuk + isi). Dipakai di halaman planner.
import { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { planner } from '../styles/planner.styles';

type Props = {
  step: number;
  title: string;
  hint: string;
  hintIsError?: boolean;
  children: ReactNode;
};

export default function FormSection({ step, title, hint, hintIsError = false, children }: Props) {
  return (
    <View style={planner.section}>
      <View style={planner.sectionHead}>
        <View style={planner.stepBadge}>
          <Text style={planner.stepText}>{step}</Text>
        </View>
        <View style={planner.sectionHeadText}>
          <Text style={planner.label}>{title}</Text>
          <Text style={[planner.hint, hintIsError && planner.hintError]}>{hint}</Text>
        </View>
      </View>
      {children}
    </View>
  );
}
