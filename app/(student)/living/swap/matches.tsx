import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button, EmptyState, StatusPill } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchSwaps } from '@/store/slices/livingSlice';
import { useTheme } from '@/hooks/use-theme';

export default function SwapMatches() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const swaps = useAppSelector((s) => s.living.swaps);

  useEffect(() => {
    dispatch(fetchSwaps());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Swap matches" onBack={() => router.back()} />
      {swaps.length === 0 ? (
        <EmptyState
          icon="swap-horizontal-outline"
          title="No swap requests"
          message="Post a request to find someone to swap rooms with."
          actionLabel="Post request"
          onAction={() => router.push('/living/swap/new')}
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {swaps.map((swap) => (
            <Card key={swap.id}>
              <View style={styles.row}>
                <AppText variant="label" numberOfLines={1} style={styles.reason}>
                  {swap.reason}
                </AppText>
                <StatusPill label={swap.status} tone="info" />
              </View>
              {swap.preferredArea ? (
                <AppText variant="caption" color="muted">
                  Preferred: {swap.preferredArea}
                </AppText>
              ) : null}
            </Card>
          ))}
          <Button title="Post a swap" variant="outline" onPress={() => router.push('/living/swap/new')} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  reason: { flexShrink: 1, marginRight: 8 },
});