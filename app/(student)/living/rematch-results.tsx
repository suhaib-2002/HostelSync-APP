import { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button, EmptyState } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchRematch } from '@/store/slices/livingSlice';
import { useTheme } from '@/hooks/use-theme';

export default function RematchResults() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const rematch = useAppSelector((s) => s.living.rematch);

  useEffect(() => {
    dispatch(fetchRematch());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Rematch results" onBack={() => router.back()} />
      {rematch.length === 0 ? (
        <EmptyState icon="people-outline" title="No new matches yet" />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {rematch.map((result) => (
            <Card key={result.id}>
              <AppText variant="label">
                {result.status === 'done' ? 'New match found' : 'Searching…'}
              </AppText>
              {result.score ? (
                <AppText variant="caption" color="muted">
                  Score {result.score}%
                </AppText>
              ) : null}
            </Card>
          ))}
          <Button title="Back to living" variant="outline" onPress={() => router.replace('/living')} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
});