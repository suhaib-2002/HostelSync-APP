import { useEffect } from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader, AppText, Card, Chip, Button, EmptyState, Skeleton } from '@/components/ui';
import { MatchCard, VerifiedBadge } from '@/components/matching';
import {
  FACILITY_OPTIONS,
  GUEST_POLICY_OPTIONS,
  HOSTEL_TYPE_OPTIONS,
  ROOM_TYPE_OPTIONS,
  labelFor,
} from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchRooms } from '@/store/slices/roomsSlice';
import { fetchMatches } from '@/store/slices/matchesSlice';
import { useTheme } from '@/hooks/use-theme';

export default function RoomDetail() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();

  const status = useAppSelector((s) => s.rooms.status);
  const room = useAppSelector((s) => s.rooms.items.find((r) => r.id === id));
  const matches = useAppSelector((s) => s.matches.items);

  useEffect(() => {
    dispatch(fetchRooms());
    dispatch(fetchMatches());
  }, [dispatch]);

  if (!room) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <ScreenHeader title="Room" onBack={() => router.back()} />
        {status === 'loading' ? (
          <View style={styles.loading}>
            <Skeleton width="100%" height={200} />
            <Skeleton width="100%" height={120} />
          </View>
        ) : (
          <EmptyState icon="bed-outline" title="Room not found" />
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title={room.title} onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        {room.images.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gallery}>
            {room.images.map((uri) => (
              <Image key={uri} source={{ uri }} style={styles.galleryImg} />
            ))}
          </ScrollView>
        ) : (
          <View style={[styles.galleryPlaceholder, { backgroundColor: theme.colors.surfaceSunken }]}>
            <Ionicons name="image-outline" size={40} color={theme.colors.textMuted} />
            <AppText variant="caption" color="muted">
              No photos yet
            </AppText>
          </View>
        )}

        <View style={styles.priceRow}>
          <View>
            <AppText variant="h3" color="primary">
              Rs {room.rentPerBed.toLocaleString()}
            </AppText>
            <AppText variant="caption" color="muted">
              per bed / month
            </AppText>
          </View>
          {room.verified ? <VerifiedBadge /> : null}
        </View>

        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={16} color={theme.colors.textMuted} />
          <AppText variant="bodySm" color="muted">
            {room.area}, {room.city}
            {room.distanceKm ? ` · ${room.distanceKm} km away` : ''}
          </AppText>
        </View>

        <View style={styles.chips}>
          <Chip label={labelFor(HOSTEL_TYPE_OPTIONS, room.hostelType)} variant="soft" />
          <Chip label={labelFor(ROOM_TYPE_OPTIONS, room.roomType)} variant="soft" />
          <Chip
            label={`${room.availableBeds} of ${room.totalBeds} beds free`}
            variant="soft"
            color="primary"
          />
        </View>

        {room.description ? (
          <AppText variant="bodySm" color="muted">
            {room.description}
          </AppText>
        ) : null}

        <AppText variant="h3">Facilities</AppText>
        <View style={styles.chips}>
          {room.facilities.map((f) => (
            <Chip key={f} label={labelFor(FACILITY_OPTIONS, f)} />
          ))}
        </View>

        <AppText variant="h3">House rules</AppText>
        <Card padded={false} style={styles.card}>
          <View style={[styles.ruleRow, { borderBottomColor: theme.colors.border }]}>
            <AppText variant="bodySm">Curfew</AppText>
            <AppText variant="bodySm" weight="medium">
              {room.curfew ?? 'None'}
            </AppText>
          </View>
          <View style={styles.ruleRow}>
            <AppText variant="bodySm">Guests</AppText>
            <AppText variant="bodySm" weight="medium">
              {labelFor(GUEST_POLICY_OPTIONS, room.guestPolicy)}
            </AppText>
          </View>
        </Card>

        {room.roommateMatch ? (
          <AppText variant="caption" color="muted">
            {room.roommateMatch.compatibleCount} compatible students · best match{' '}
            {room.roommateMatch.bestScore ?? '\u2014'}%
          </AppText>
        ) : null}

        {room.roommateMatch ? (
          <>
            <AppText variant="h3">Compatible roommates for this room</AppText>
            <Card>
              <AppText variant="bodySm" weight="semibold">
                {room.roommateMatch.compatibleCount} students match this room
              </AppText>
              {room.roommateMatch.bestScore ? (
                <AppText variant="caption" color="muted" style={styles.marginTop}>
                  Best match {room.roommateMatch.bestScore}%
                </AppText>
              ) : null}
            </Card>
            {matches.slice(0, 3).map((match) => (
              <MatchCard
                key={match.id}
                name={match.student.fullName}
                age={match.student.age}
                score={match.score}
                verified={match.verified}
                headline={match.student.department}
                area={match.student.hostelArea ?? match.student.city}
                tags={match.reasons.map((r) => r.label)}
                onPress={() => router.push(`/match/${match.id}`)}
              />
            ))}
            <Button
              title="Find roommates"
              variant="outline"
              fullWidth
              onPress={() => router.push('/find-together')}
            />
          </>
        ) : null}

        <Button
          title="Request a bed"
          size="lg"
          fullWidth
          onPress={() => router.push(`/room/${room.id}/request`)}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  loading: { padding: 16, gap: 12 },
  gallery: { marginHorizontal: -16 },
  galleryImg: { width: 280, height: 180, marginRight: 8, borderRadius: 12 },
  galleryPlaceholder: {
    height: 180,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  priceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  card: { overflow: 'hidden' },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  marginTop: { marginTop: 4 },
});