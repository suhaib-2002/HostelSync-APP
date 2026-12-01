import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Input, Button, AppText, useToast } from '@/components/ui';
import { useAppDispatch } from '@/store/hooks';
import { createPoll } from '@/store/slices/pollsSlice';

export default function NewPoll() {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState<string[]>(['', '']);
  const [saving, setSaving] = useState(false);

  const setOption = (index: number, value: string) =>
    setOptions((prev) => prev.map((option, i) => (i === index ? value : option)));

  const addOption = () => {
    if (options.length < 5) setOptions((prev) => [...prev, '']);
  };

  const removeOption = (index: number) => {
    if (options.length > 2) setOptions((prev) => prev.filter((_, i) => i !== index));
  };

  const submit = async () => {
    const filled = options.map((option) => option.trim()).filter(Boolean);
    if (!question.trim() || filled.length < 2) {
      toast.showToast('Add a question and at least 2 options', 'error');
      return;
    }
    setSaving(true);
    try {
      await dispatch(
        createPoll({
          conversationId: String(id),
          question: question.trim(),
          options: filled,
        }),
      ).unwrap();
      toast.showToast('Poll created', 'success');
      router.back();
    } catch {
      toast.showToast('Could not create poll', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title="Create poll"
      onBack={() => router.back()}
      footer={<Button title="Create poll" size="lg" fullWidth loading={saving} onPress={submit} />}
    >
      <Input
        label="Question"
        placeholder="e.g. What quiet hours work for you?"
        value={question}
        onChangeText={setQuestion}
      />

      <AppText variant="label">Options (2–5)</AppText>
      {options.map((option, index) => (
        <View key={index} style={styles.optionRow}>
          <View style={styles.optionInput}>
            <Input
              placeholder={`Option ${index + 1}`}
              value={option}
              onChangeText={(value) => setOption(index, value)}
            />
          </View>
          {options.length > 2 ? (
            <Button title="×" variant="ghost" onPress={() => removeOption(index)} />
          ) : null}
        </View>
      ))}

      {options.length < 5 ? (
        <Button title="Add option" variant="outline" onPress={addOption} />
      ) : null}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  optionRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  optionInput: { flex: 1 },
});