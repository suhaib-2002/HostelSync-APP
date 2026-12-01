import { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, EmptyState, Skeleton } from '@/components/ui';
import { BedTile } from '@/components/owner';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOwnerListings } from '@/store/slices/ownerSlice';
import { ownerApi } from '@/services';
import type { Bed, BedStatus } from '@/types';
import { useTheme } from '@/hooks/use-theme';

const STATUS_ORDER: BedStatus[] = ['available', 'occupied', 'requested', 'maintenance'];

export default function ManageBeds() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();
  const room = useAppSelector((s) => s.owner.listings.find((r) => r.id === id));

  const [beds, setBeds] = useState<Bed[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!room) dispatch(fetchOwnerListings());
  }, [dispatch, room]);

  useEffect(() => {
    let active = true;
    ownerApi
      .getListingBeds(String(id))
      .then((result) => {
        if (active) {
          setBeds(result);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const cycleStatus = async (bed: Bed) => {
    const next = STATUS_ORDER[(STATUS_ORDER.indexOf(bed.status) + 1) % STATUS_ORDER.length];
    try {
      const updated = await ownerApi.updateBed(String(id), bed.id, { status: next });
      setBeds((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
    } catch {
      // Ignore; keep the previous state.
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Manage beds" subtitle={room?.title} onBack={() => router.back()} />

      {loading ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={72} />
          <Skeleton width="100%" height={72} />
        </View>
      ) : beds.length === 0 ? (
        <EmptyState icon="bed-outline" title="No beds" />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <AppText variant="caption" color="muted">
            Tap a bed to cycle its status.
          </AppText>
          {beds.map((bed) => (
            <BedTile
              key={bed.id}
              label={bed.label}
              status={bed.status}
              price={bed.price ? `Rs ${bed.price.toLocaleString()}` : undefined}
              occupantName={bed.occupantName}
              onPress={() => cycleStatus(bed)}
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  loading: { padding: 16, gap: 12 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
});