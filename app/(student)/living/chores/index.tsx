import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, ToggleRow, Button, Skeleton } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchChores, toggleChore } from '@/store/slices/livingSlice';
import { useTheme } from '@/hooks/use-theme';

export default function Chores() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const chores = useAppSelector((s) => s.living.chores);

  useEffect(() => {
    dispatch(fetchChores());
  }, [dispatch]);

  const remaining = chores.filter((c) => !c.done).length;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Chore rota"
        onBack={() => router.back()}
        right={<Button title="Add" size="sm" onPress={() => router.push('/living/chores/new')} />}
      />

      {chores.length === 0 ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={72} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <AppText variant="caption" color="muted">
            {remaining} remaining
          </AppText>
          {chores.map((chore) => (
            <Card key={chore.id}>
              <ToggleRow
                label={chore.title}
                description={
                  chore.dueDate ? `Due ${chore.dueDate.slice(0, 10)}` : chore.frequency
                }
                value={chore.done}
                onChange={(value) => dispatch(toggleChore({ id: chore.id, done: value }))}
              />
            </Card>
          ))}
          <Button
            title="Reminders"
            variant="outline"
            onPress={() => router.push('/living/chores/reminders')}
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  loading: { padding: 16 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
});