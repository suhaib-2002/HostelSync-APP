import { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button, EmptyState, useToast } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchExpenses } from '@/store/slices/livingSlice';
import { livingApi } from '@/services';
import { useTheme } from '@/hooks/use-theme';

export default function ExpenseDetail() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();
  const expense = useAppSelector((s) => s.living.expenses.find((e) => e.id === id));

  useEffect(() => {
    dispatch(fetchExpenses());
  }, [dispatch]);

  if (!expense) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <ScreenHeader title="Expense" onBack={() => router.back()} />
        <EmptyState icon="receipt-outline" title="Expense not found" />
      </SafeAreaView>
    );
  }

  const share = expense.splitBetween.length
    ? expense.amount / expense.splitBetween.length
    : expense.amount;

  const settle = async () => {
    try {
      await livingApi.settleUp(expense.id);
      toast.showToast('Settled', 'success');
    } catch {
      toast.showToast('Could not settle', 'error');
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title={expense.title} onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <AppText variant="h2" color="primary">
            Rs {expense.amount.toLocaleString()}
          </AppText>
          <AppText variant="caption" color="muted">
            {expense.category} · paid by {expense.paidBy}
          </AppText>
        </Card>

        <Card>
          <AppText variant="label">Split between</AppText>
          {expense.splitBetween.map((member) => (
            <AppText key={member} variant="bodySm">
              {member === 's1' ? 'You' : 'Roommate'} · Rs {Math.round(share).toLocaleString()}
            </AppText>
          ))}
        </Card>

        <Button title="Settle up" onPress={settle} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
});