import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, StatCard, Card, Button, Skeleton } from '@/components/ui';
import { RoomCard } from '@/components/rooms';
import { SOSShieldButton } from '@/components/safety';
import { FACILITY_OPTIONS, labelFor } from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchOwnerDashboard,
  fetchOwnerListings,
  fetchOwnerRequests,
} from '@/store/slices/ownerSlice';
import { useTheme } from '@/hooks/use-theme';

export default function OwnerHome() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { dashboard, listings, status } = useAppSelector((s) => s.owner);

  useEffect(() => {
    dispatch(fetchOwnerDashboard());
    dispatch(fetchOwnerListings());
    dispatch(fetchOwnerRequests());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Owner"
        subtitle="Your dashboard"
        right={<SOSShieldButton onPress={() => router.push('/safety/sos')} />}
      />

      {status === 'loading' && !dashboard ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={100} />
          <Skeleton width="100%" height={160} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.stats}>
            <StatCard label="Listings" value={dashboard?.listings ?? 0} icon="business-outline" />
            <StatCard label="Free beds" value={dashboard?.freeBeds ?? 0} icon="bed-outline" />
            <StatCard
              label="New requests"
              value={dashboard?.newRequests ?? 0}
              icon="file-tray-outline"
            />
          </View>

          <View style={styles.row}>
            <Button
              title="Add listing"
              style={styles.flex}
              onPress={() => router.push('/owner/listing/new')}
            />
            <Button
              title="Requests"
              variant="outline"
              style={styles.flex}
              onPress={() => router.push('/owner/requests')}
            />
          </View>

          <AppText variant="h3">Your listings</AppText>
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
  loading: { padding: 16, gap: 12 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  stats: { flexDirection: 'row', gap: 12 },
  row: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
});