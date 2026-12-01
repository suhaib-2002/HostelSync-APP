import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Input, Button, Chip, AppText, useToast } from '@/components/ui';
import { useAppDispatch } from '@/store/hooks';
import { addChore } from '@/store/slices/livingSlice';
import type { ChoreFrequency } from '@/types';

const FREQUENCIES: ChoreFrequency[] = ['daily', 'weekly', 'once'];

export default function NewChore() {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [frequency, setFrequency] = useState<ChoreFrequency>('weekly');
  const [saving, setSaving] = useState(false);

  const submit = async () => {
    if (!title.trim()) {
      toast.showToast('Add a title', 'error');
      return;
    }
    setSaving(true);
    try {
      await dispatch(
        addChore({
          title: title.trim(),
          assigneeId: assignee.trim() || undefined,
          frequency,
        }),
      ).unwrap();
      toast.showToast('Chore added', 'success');
      router.back();
    } catch {
      toast.showToast('Could not add chore', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title="Add chore"
      onBack={() => router.back()}
      footer={<Button title="Add chore" size="lg" fullWidth loading={saving} onPress={submit} />}
    >
      <Input label="Title" placeholder="e.g. Clean kitchen" value={title} onChangeText={setTitle} />
      <Input
        label="Assign to (optional)"
        placeholder="Roommate name or id"
        value={assignee}
        onChangeText={setAssignee}
      />
      <AppText variant="label">Frequency</AppText>
      <View style={styles.wrap}>
        {FREQUENCIES.map((freq) => (
          <Chip key={freq} label={freq} selected={frequency === freq} onPress={() => setFrequency(freq)} />
        ))}
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});