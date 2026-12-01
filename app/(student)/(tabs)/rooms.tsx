import { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MapView, Marker } from '@/components/maps';
import { ScreenHeader, SegmentedControl, EmptyState, Skeleton, Button } from '@/components/ui';
import { RoomCard, ComboRoomCard } from '@/components/rooms';
import { SOSShieldButton } from '@/components/safety';
import { FACILITY_OPTIONS, labelFor } from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchRooms, setSavedRooms } from '@/store/slices/roomsSlice';
import { roomsApi } from '@/services';
import { useTheme } from '@/hooks/use-theme';
import type { Room } from '@/types';

type Browse = 'rooms' | 'combo';
type ViewMode = 'list' | 'map';

export default function RoomsTab() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { items, savedIds, status } = useAppSelector((s) => s.rooms);
  const roomFilters = useAppSelector((s) => s.filters.room);

  const [browse, setBrowse] = useState<Browse>('rooms');
  const [view, setView] = useState<ViewMode>('list');

  useEffect(() => {
    dispatch(fetchRooms(roomFilters));
  }, [dispatch, roomFilters]);

  useEffect(() => {
    roomsApi
      .getSavedRoomIds()
      .then((ids) => dispatch(setSavedRooms(ids)))
      .catch(() => undefined);
  }, [dispatch]);

  const saved = new Set(savedIds);

  const toggleSave = (id: string) => {
    const isSaved = saved.has(id);
    dispatch(setSavedRooms(isSaved ? savedIds.filter((x) => x !== id) : [...savedIds, id]));
    void roomsApi.toggleSavedRoom(id, !isSaved).catch(() => undefined);
  };

  const facilitiesOf = (room: Room) => room.facilities.map((f) => labelFor(FACILITY_OPTIONS, f));

  const renderRoom = ({ item }: { item: Room }) => (
    <View>
      <RoomCard
        title={item.title}
        area={item.area}
        city={item.city}
        price={`Rs ${item.rentPerBed.toLocaleString()}`}
        priceSuffix="/ bed"
        bedsAvailable={item.availableBeds}
        totalBeds={item.totalBeds}
        distanceKm={item.distanceKm}
        facilities={facilitiesOf(item)}
        verified={item.verified}
        onPress={() => router.push(`/room/${item.id}`)}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={saved.has(item.id) ? 'Unsave room' : 'Save room'}
        onPress={() => toggleSave(item.id)}
        hitSlop={8}
        style={[styles.saveBtn, { backgroundColor: theme.colors.surface }]}
      >
        <Ionicons
          name={saved.has(item.id) ? 'heart' : 'heart-outline'}
          size={20}
          color={saved.has(item.id) ? theme.colors.danger : theme.colors.textMuted}
        />
      </Pressable>
    </View>
  );

  const renderCombo = ({ item }: { item: Room }) => (
    <ComboRoomCard
      title={item.title}
      area={item.area}
      city={item.city}
      price={`Rs ${item.rentPerBed.toLocaleString()}`}
      priceSuffix="/ bed"
      bedsAvailable={item.availableBeds}
      totalBeds={item.totalBeds}
      distanceKm={item.distanceKm}
      facilities={facilitiesOf(item)}
      verified={item.verified}
      roommateCount={item.roommateMatch?.compatibleCount ?? 0}
      bestScore={item.roommateMatch?.bestScore}
      onPress={() => router.push(`/room/${item.id}`)}
    />
  );

  const loading = status === 'loading' && items.length === 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Rooms"
        subtitle={`${items.length} available`}
        right={
          <View style={styles.headerActions}>
            <Pressable hitSlop={8} onPress={() => router.push('/room-filters')}>
              <Ionicons name="options-outline" size={22} color={theme.colors.text} />
            </Pressable>
            <SOSShieldButton onPress={() => router.push('/safety/sos')} />
          </View>
        }
      />

      <View style={styles.toggle}>
        <SegmentedControl
          value={browse}
          onChange={(value) => setBrowse(value as Browse)}
          options={[
            { label: 'Rooms only', value: 'rooms' },
            { label: 'Rooms + roommates', value: 'combo' },
          ]}
        />
      </View>

      {loading ? (
        <View style={styles.body}>
          <Skeleton width="100%" height={220} />
          <Skeleton width="100%" height={220} />
        </View>
      ) : browse === 'combo' ? (
        <FlatList
          style={styles.flex}
          data={items}
          keyExtractor={(r) => r.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <View style={styles.comboHeader}>
              <Button
                title="Combined filters"
                size="sm"
                variant="outline"
                onPress={() => router.push('/find-together/filters')}
              />
            </View>
          }
          ListEmptyComponent={
            <EmptyState icon="people-outline" title="No rooms" message="Try adjusting your filters." />
          }
          renderItem={renderCombo}
        />
      ) : view === 'map' ? (
        items.length === 0 ? (
          <EmptyState icon="map-outline" title="No rooms" />
        ) : (
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 31.5204,
              longitude: 74.3587,
              latitudeDelta: 0.08,
              longitudeDelta: 0.08,
            }}
          >
            {items
              .filter((room) => room.coordinates)
              .map((room) => (
                <Marker
                  key={room.id}
                  coordinate={room.coordinates as { latitude: number; longitude: number }}
                  title={room.title}
                  description={`${room.area} · Rs ${room.rentPerBed.toLocaleString()}`}
                  onCalloutPress={() => router.push(`/room/${room.id}`)}
                />
              ))}
          </MapView>
        )
      ) : (
        <>
          <View style={styles.toggle}>
            <SegmentedControl
              value={view}
              onChange={(value) => setView(value as ViewMode)}
              options={[
                { label: 'List', value: 'list' },
                { label: 'Map', value: 'map' },
              ]}
            />
          </View>
          <FlatList
            style={styles.flex}
            data={items}
            keyExtractor={(r) => r.id}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <EmptyState
                icon="bed-outline"
                title="No rooms found"
                message="Try adjusting your filters."
                actionLabel="Filters"
                onAction={() => router.push('/room-filters')}
              />
            }
            renderItem={renderRoom}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  body: { flex: 1, padding: 16, gap: 12 },
  map: { flex: 1 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  toggle: { paddingHorizontal: 16, paddingBottom: 8 },
  list: { padding: 16, gap: 16, paddingBottom: 32 },
  comboHeader: { marginBottom: 4 },
  saveBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 2px 6px 0px rgba(33, 28, 84, 0.14)',
  },
});