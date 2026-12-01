import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, EmptyState, Skeleton, Button } from '@/components/ui';
import { RoomCard } from '@/components/rooms';
import { FACILITY_OPTIONS, labelFor } from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOwnerListings } from '@/store/slices/ownerSlice';
import { useTheme } from '@/hooks/use-theme';

export default function ListingPreview() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { listings, status } = useAppSelector((s) => s.owner);
  const room = listings[0];

  useEffect(() => {
    dispatch(fetchOwnerListings());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Listing preview" onBack={() => router.back()} />

      {status === 'loading' && !room ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={220} />
        </View>
      ) : !room ? (
        <EmptyState icon="bed-outline" title="Nothing to preview" />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <AppText variant="caption" color="muted">
            This is how students see your listing.
          </AppText>
          <RoomCard
            title={room.title}
            area={room.area}
            city={room.city}
            price={`Rs ${room.rentPerBed.toLocaleString()}`}
            priceSuffix="/ bed"
            bedsAvailable={room.availableBeds}
            totalBeds={room.totalBeds}
            distanceKm={room.distanceKm}
            facilities={room.facilities.map((f) => labelFor(FACILITY_OPTIONS, f))}
            verified={room.verified}
            onPress={() => {}}
          />
          <Button
            title="Edit listing"
            variant="outline"
            fullWidth
            onPress={() => router.push(`/owner/listing/${room.id}/edit`)}
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  loading: { padding: 16, gap: 12 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
});