import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button, Skeleton } from '@/components/ui';
import { RoomCard } from '@/components/rooms';
import { SOSShieldButton } from '@/components/safety';
import { FACILITY_OPTIONS, labelFor } from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOwnerListings } from '@/store/slices/ownerSlice';
import { useTheme } from '@/hooks/use-theme';

export default function OwnerListings() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { listings, status } = useAppSelector((s) => s.owner);

  useEffect(() => {
    dispatch(fetchOwnerListings());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Listings"
        right={<SOSShieldButton onPress={() => router.push('/safety/sos')} />}
      />

      <View style={styles.actions}>
        <Button
          title="Add listing"
          size="sm"
          onPress={() => router.push('/owner/listing/new')}
        />
      </View>

      {status === 'loading' && listings.length === 0 ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={200} />
          <Skeleton width="100%" height={200} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {listings.length === 0 ? (
            <Card>
              <AppText variant="bodySm" color="muted">
                No listings yet. Add your first property.
              </AppText>
            </Card>
          ) : (
            listings.map((room) => (
              <RoomCard
                key={room.id}
                title={room.title}
                area={room.area}
                city={room.city}
                price={`Rs ${room.rentPerBed.toLocaleString()}`}
                priceSuffix="/ bed"
                bedsAvailable={room.availableBeds}
                totalBeds={room.totalBeds}
                facilities={room.facilities.map((f) => labelFor(FACILITY_OPTIONS, f))}
                verified={room.verified}
                onPress={() => router.push(`/owner/listing/${room.id}/edit`)}
              />
            ))
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  actions: { paddingHorizontal: 16, paddingBottom: 8 },
  loading: { padding: 16, gap: 12 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
});