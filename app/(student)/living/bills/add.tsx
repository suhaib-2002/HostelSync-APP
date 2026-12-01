import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Input, Button, Chip, AppText, useToast } from '@/components/ui';
import { useAppDispatch } from '@/store/hooks';
import { addExpense } from '@/store/slices/livingSlice';
import type { BillCategory } from '@/types';

const CATEGORIES: BillCategory[] = ['rent', 'utilities', 'groceries', 'internet', 'other'];
const MEMBERS = ['s1', 's2'];

export default function AddExpense() {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<BillCategory>('groceries');
  const [split, setSplit] = useState<string[]>(MEMBERS);
  const [saving, setSaving] = useState(false);

  const toggleMember = (member: string) =>
    setSplit((prev) =>
      prev.includes(member) ? prev.filter((m) => m !== member) : [...prev, member],
    );

  const submit = async () => {
    if (!title.trim() || !amount.trim() || split.length === 0) {
      toast.showToast('Fill title, amount and split', 'error');
      return;
    }
    setSaving(true);
    try {
      await dispatch(
        addExpense({
          title: title.trim(),
          amount: Number(amount),
          category,
          paidBy: 's1',
          splitBetween: split,
        }),
      ).unwrap();
      toast.showToast('Expense added', 'success');
      router.back();
    } catch {
      toast.showToast('Could not add expense', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title="Add expense"
      onBack={() => router.back()}
      footer={<Button title="Add expense" size="lg" fullWidth loading={saving} onPress={submit} />}
    >
      <Input label="Title" placeholder="e.g. Wi-Fi bill" value={title} onChangeText={setTitle} />
      <Input label="Amount" keyboardType="number-pad" value={amount} onChangeText={setAmount} />

      <AppText variant="label">Category</AppText>
      <View style={styles.wrap}>
        {CATEGORIES.map((item) => (
          <Chip key={item} label={item} selected={category === item} onPress={() => setCategory(item)} />
        ))}
      </View>

      <AppText variant="label">Split between</AppText>
      <View style={styles.wrap}>
        {MEMBERS.map((member) => (
          <Chip
            key={member}
            label={member === 's1' ? 'You' : 'Roommate'}
            selected={split.includes(member)}
            onPress={() => toggleMember(member)}
          />
        ))}
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});