import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchExpenses } from '@/store/slices/livingSlice';
import { useTheme } from '@/hooks/use-theme';

export default function SplitBalances() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const expenses = useAppSelector((s) => s.living.expenses);

  useEffect(() => {
    dispatch(fetchExpenses());
  }, [dispatch]);

  const balances: Record<string, number> = {};
  expenses.forEach((expense) => {
    const share = expense.splitBetween.length
      ? expense.amount / expense.splitBetween.length
      : expense.amount;
    balances[expense.paidBy] = (balances[expense.paidBy] ?? 0) + expense.amount;
    expense.splitBetween.forEach((member) => {
      balances[member] = (balances[member] ?? 0) - share;
    });
  });

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Split & balances" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="bodySm" color="muted">
          Positive = owed back, negative = owes.
        </AppText>

        {Object.entries(balances).map(([member, value]) => (
          <Card key={member}>
            <View style={styles.row}>
              <AppText variant="label">{member === 's1' ? 'You' : 'Roommate'}</AppText>
              <AppText variant="h3" color={value >= 0 ? 'success' : 'danger'}>
                {value >= 0 ? '+' : ''}Rs {Math.round(value).toLocaleString()}
              </AppText>
            </View>
          </Card>
        ))}

        <Button title="Settle up" onPress={() => router.push('/living/bills/settle')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});