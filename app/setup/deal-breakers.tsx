import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import {
  FormScreen,
} from '@/components/layouts/FormScreen';
import { Input, ToggleRow, Chip, AppText, Button, StepProgress, Card } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateDraft } from '@/store/slices/setupSlice';
import type { DealBreaker } from '@/types';

const COMMON = ['Non-smoker', 'Very tidy', 'Early sleeper', 'Quiet study', 'No guests', 'Vegetarian'];

export default function DealBreakers() {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.setup.draft);
  const [selected, setSelected] = useState<DealBreaker[]>(draft.dealBreakers ?? []);
  const [custom, setCustom] = useState('');

  const has = (label: string) => selected.some((d) => d.label === label);

  const toggle = (label: string) => {
    setSelected((prev) =>
      prev.some((d) => d.label === label)
        ? prev.filter((d) => d.label !== label)
        : [...prev, { id: label, label, mustMatch: true }],
    );
  };

  const addCustom = () => {
    const label = custom.trim();
    if (!label) return;
    setSelected((prev) =>
      prev.some((d) => d.label === label)
        ? prev
        : [...prev, { id: `custom-${Date.now()}`, label, mustMatch: true }],
    );
    setCustom('');
  };

  const next = () => {
    dispatch(updateDraft({ dealBreakers: selected }));
    router.push('/setup/photo');
  };

  const customSelected = selected.filter((d) => d.id.startsWith('custom-'));

  return (
    <FormScreen
      title="Deal-breakers"
      onBack={() => router.back()}
      footer={<Button title="Next" size="lg" fullWidth onPress={next} />}
    >
      <StepProgress current={3} total={4} />
      <AppText variant="bodySm" color="muted">
        Turn on the things another person must match.
      </AppText>

      <Card padded={false} style={styles.card}>
        {COMMON.map((label) => (
          <ToggleRow key={label} label={label} value={has(label)} onChange={() => toggle(label)} />
        ))}
      </Card>

      <View style={styles.customRow}>
        <View style={styles.customInput}>
          <Input placeholder="Add a custom deal-breaker" value={custom} onChangeText={setCustom} />
        </View>
        <Button title="Add" variant="outline" onPress={addCustom} />
      </View>

      {customSelected.length > 0 ? (
        <View style={styles.chips}>
          {customSelected.map((d) => (
            <Chip key={d.id} label={d.label} selected onPress={() => toggle(d.label)} />
          ))}
        </View>
      ) : null}

      <AppText variant="caption" color="muted">
        {selected.length} selected
      </AppText>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
  customRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  customInput: {
    flex: 1,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});