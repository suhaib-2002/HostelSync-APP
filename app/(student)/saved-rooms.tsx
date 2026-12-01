import { useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, EmptyState, Skeleton } from '@/components/ui';
import { RoomCard } from '@/components/rooms';
import { FACILITY_OPTIONS, labelFor } from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchRooms } from '@/store/slices/roomsSlice';
import { useTheme } from '@/hooks/use-theme';
import type { Room } from '@/types';

export default function SavedRooms() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { items, savedIds, status } = useAppSelector((s) => s.rooms);

  useEffect(() => {
    if (items.length === 0) dispatch(fetchRooms());
  }, [dispatch, items.length]);

  const saved = items.filter((room) => savedIds.includes(room.id));

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Saved rooms" onBack={() => router.back()} />
      {status === 'loading' && items.length === 0 ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={220} />
          <Skeleton width="100%" height={220} />
        </View>
      ) : (
        <FlatList
          data={saved}
          keyExtractor={(room) => room.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <EmptyState
              icon="heart-outline"
              title="No saved rooms"
              message="Tap the heart on a room to save it here."
            />
          }
          renderItem={({ item }: { item: Room }) => (
            <RoomCard
              title={item.title}
              area={item.area}
              city={item.city}
              price={`Rs ${item.rentPerBed.toLocaleString()}`}
              priceSuffix="/ bed"
              bedsAvailable={item.availableBeds}
              totalBeds={item.totalBeds}
              distanceKm={item.distanceKm}
              facilities={item.facilities.map((f) => labelFor(FACILITY_OPTIONS, f))}
              verified={item.verified}
              onPress={() => router.push(`/room/${item.id}`)}
              style={styles.card}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  loading: { padding: 16, gap: 12 },
  list: { padding: 16, gap: 16, paddingBottom: 32 },
  card: { marginBottom: 0 },
});