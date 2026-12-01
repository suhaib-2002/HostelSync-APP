import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, EmptyState, StatusPill } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchChores } from '@/store/slices/livingSlice';
import { useTheme } from '@/hooks/use-theme';

export default function ChoreReminders() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const chores = useAppSelector((s) => s.living.chores);

  useEffect(() => {
    dispatch(fetchChores());
  }, [dispatch]);

  const withDue = chores.filter((c) => c.dueDate);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Chore reminders" onBack={() => router.back()} />
      {withDue.length === 0 ? (
        <EmptyState icon="notifications-outline" title="No reminders" />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {withDue.map((chore) => (
            <Card key={chore.id}>
              <View style={styles.row}>
                <AppText variant="label">{chore.title}</AppText>
                <StatusPill
                  label={chore.done ? 'Done' : 'Due'}
                  tone={chore.done ? 'success' : 'warning'}
                />
              </View>
              <AppText variant="caption" color="muted">
                Due {chore.dueDate?.slice(0, 10)}
              </AppText>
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