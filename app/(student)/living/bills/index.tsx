import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button, ListItem, StatCard } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchExpenses, fetchSummary } from '@/store/slices/livingSlice';
import { useTheme } from '@/hooks/use-theme';

export default function Bills() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { expenses, summary } = useAppSelector((s) => s.living);

  useEffect(() => {
    dispatch(fetchExpenses());
    dispatch(fetchSummary());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Shared bills"
        onBack={() => router.back()}
        right={<Button title="Add" size="sm" onPress={() => router.push('/living/bills/add')} />}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <StatCard label="This month" value={`Rs ${summary?.total ?? 0}`} icon="wallet-outline" />

        <View style={styles.actions}>
          <Button
            title="Split & balances"
            size="sm"
            variant="outline"
            onPress={() => router.push('/living/bills/split')}
          />
          <Button
            title="Summary"
            size="sm"
            variant="ghost"
            onPress={() => router.push('/living/bills/summary')}
          />
        </View>

        <AppText variant="h3">Expenses</AppText>
        {expenses.length === 0 ? (
          <Card>
            <AppText variant="bodySm" color="muted">
              No expenses yet.
            </AppText>
          </Card>
        ) : (
          expenses.map((expense) => (
            <ListItem
              key={expense.id}
              title={expense.title}
              description={`Rs ${expense.amount.toLocaleString()} · paid by ${expense.paidBy}`}
              iconName="receipt-outline"
              chevron
              onPress={() => router.push(`/living/bills/${expense.id}`)}
            />
          ))
        )}

        <Button title="Settle up" variant="outline" onPress={() => router.push('/living/bills/settle')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  actions: { flexDirection: 'row', gap: 8 },
});