import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button, EmptyState, useToast } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchExpenses } from '@/store/slices/livingSlice';
import { livingApi } from '@/services';
import { useTheme } from '@/hooks/use-theme';

export default function SettleUp() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const expenses = useAppSelector((s) => s.living.expenses);

  useEffect(() => {
    dispatch(fetchExpenses());
  }, [dispatch]);

  const settle = async (id: string) => {
    try {
      await livingApi.settleUp(id);
      toast.showToast('Settled', 'success');
    } catch {
      toast.showToast('Could not settle', 'error');
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Settle up" onBack={() => router.back()} />
      {expenses.length === 0 ? (
        <EmptyState icon="wallet-outline" title="Nothing to settle" />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {expenses.map((expense) => (
            <Card key={expense.id}>
              <View style={styles.row}>
                <View>
                  <AppText variant="label">{expense.title}</AppText>
                  <AppText variant="caption" color="muted">
                    Rs {expense.amount.toLocaleString()}
                  </AppText>
                </View>
                <Button title="Settle" size="sm" onPress={() => settle(expense.id)} />
              </View>
            </Card>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});