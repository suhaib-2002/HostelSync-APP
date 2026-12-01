import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, StatCard } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchSummary } from '@/store/slices/livingSlice';
import { useTheme } from '@/hooks/use-theme';

export default function MonthlySummary() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const summary = useAppSelector((s) => s.living.summary);

  useEffect(() => {
    dispatch(fetchSummary());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Monthly summary" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <StatCard
          label={summary?.month ?? 'This month'}
          value={`Rs ${summary?.total ?? 0}`}
          icon="calendar-outline"
        />

        <AppText variant="h3">By category</AppText>
        {summary
          ? Object.entries(summary.byCategory).map(([category, amount]) => (
              <Card key={category}>
                <View style={styles.row}>
                  <AppText variant="bodySm">{category}</AppText>
                  <AppText variant="label">Rs {Number(amount).toLocaleString()}</AppText>
                </View>
              </Card>
            ))
          : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});