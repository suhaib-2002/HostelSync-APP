import { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader, SegmentedControl, EmptyState, Skeleton } from '@/components/ui';
import { ComboRoomCard } from '@/components/rooms';
import { MatchCard } from '@/components/matching';
import { FACILITY_OPTIONS, labelFor } from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchRooms } from '@/store/slices/roomsSlice';
import { fetchMatches } from '@/store/slices/matchesSlice';
import { useTheme } from '@/hooks/use-theme';
import type { Match, Room } from '@/types';

type Tab = 'rooms' | 'roommates';

export default function FindTogether() {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  const rooms = useAppSelector((s) => s.rooms.items);
  const matches = useAppSelector((s) => s.matches.items);
  const roomsStatus = useAppSelector((s) => s.rooms.status);
  const roomFilters = useAppSelector((s) => s.filters.room);
  const matchFilters = useAppSelector((s) => s.filters.match);

  const [tab, setTab] = useState<Tab>('rooms');

  useEffect(() => {
    dispatch(fetchRooms(roomFilters));
  }, [dispatch, roomFilters]);

  useEffect(() => {
    dispatch(fetchMatches(matchFilters));
  }, [dispatch, matchFilters]);

  const loading = roomsStatus === 'loading' && rooms.length === 0;

  const renderRoom = ({ item }: { item: Room }) => (
    <ComboRoomCard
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
      roommateCount={item.roommateMatch?.compatibleCount ?? 0}
      bestScore={item.roommateMatch?.bestScore}
      onPress={() => router.push(`/room/${item.id}`)}
    />
  );

  const renderRoommate = ({ item }: { item: Match }) => (
    <MatchCard
      name={item.student.fullName}
      age={item.student.age}
      score={item.score}
      verified={item.verified}
      headline={item.student.department}
      area={item.student.hostelArea ?? item.student.city}
      tags={item.reasons.map((r) => r.label)}
      onPress={() => router.push(`/match/${item.id}`)}
    />
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Rooms + roommates"
        onBack={() => router.back()}
        right={
          <Pressable hitSlop={8} onPress={() => router.push('/find-together/filters')}>
            <Ionicons name="options-outline" size={22} color={theme.colors.text} />
          </Pressable>
        }
      />

      <View style={styles.toggle}>
        <SegmentedControl
          value={tab}
          onChange={(value) => setTab(value as Tab)}
          options={[
            { label: 'Rooms', value: 'rooms' },
            { label: 'Roommates', value: 'roommates' },
          ]}
        />
      </View>

      {loading ? (
        <View style={styles.body}>
          <Skeleton width="100%" height={200} />
          <Skeleton width="100%" height={200} />
        </View>
      ) : tab === 'rooms' ? (
        <FlatList
          data={rooms}
          keyExtractor={(r) => r.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<EmptyState icon="bed-outline" title="No rooms" />}
          renderItem={renderRoom}
        />
      ) : (
        <FlatList
          data={matches}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<EmptyState icon="people-outline" title="No roommates" />}
          renderItem={renderRoommate}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  body: { flex: 1, padding: 16, gap: 12 },
  toggle: { paddingHorizontal: 16, paddingBottom: 8 },
  list: { padding: 16, gap: 16, paddingBottom: 32 },
});