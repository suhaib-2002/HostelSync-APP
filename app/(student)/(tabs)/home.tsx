import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppText, Card, StatCard, ListItem } from '@/components/ui';
import { ScoreRing, VerificationLock } from '@/components/matching';
import { SOSShieldButton } from '@/components/safety';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMatches } from '@/store/slices/matchesSlice';
import { fetchRooms } from '@/store/slices/roomsSlice';
import { fetchConnectRequests } from '@/store/slices/requestsSlice';
import { fetchLivingHub } from '@/store/slices/livingSlice';
import { useConnectedIds } from '@/hooks/use-connection';
import { displayName } from '@/utils/privacy';
import { theme } from '@/theme';

export default function Home() {
  const dispatch = useAppDispatch();
  const { userName, verification } = useAppSelector((s) => s.auth);
  const matchFilters = useAppSelector((s) => s.filters.match);
  const roomFilters = useAppSelector((s) => s.filters.room);
  const matches = useAppSelector((s) => s.matches.items);
  const rooms = useAppSelector((s) => s.rooms.items);
  const requests = useAppSelector((s) => s.requests.connect);
  const hub = useAppSelector((s) => s.living.hub);
  const connected = useConnectedIds();
  const approved = verification === 'approved';

  useEffect(() => {
    dispatch(fetchMatches(matchFilters));
    dispatch(fetchRooms(roomFilters));
    dispatch(fetchConnectRequests());
    dispatch(fetchLivingHub());
  }, [dispatch, matchFilters, roomFilters]);

  const best = [...matches].sort((a, b) => b.score - a.score)[0];
  const pending = requests.filter((r) => r.status === 'pending').length;

  const tiles = [
    { label: 'Requests', value: `${pending} new`, icon: 'heart-outline' as const, to: '/requests' as const },
    { label: 'Shared living', value: hub ? `Rs ${hub.balance.toLocaleString()}` : '-', icon: 'clipboard-outline' as const, to: '/living' as const },
    { label: 'Mini-tests', value: 'Start', icon: 'sparkles-outline' as const, to: '/setup/test-intro' as const },
    { label: 'Assistant', value: 'Ask', icon: 'chatbubble-ellipses-outline' as const, to: '/assistant' as const },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.flex}>
            <AppText variant="caption" color="muted">
              Assalam-o-alaikum
            </AppText>
            <AppText variant="h2" numberOfLines={1}>
              {userName.split(' ')[0] || 'there'}
            </AppText>
          </View>
          <IconButton label="Notifications" icon="notifications-outline" onPress={() => router.push('/notifications')} />
          <IconButton label="Profile" icon="person-outline" onPress={() => router.push('/profile')} />
          <SOSShieldButton onPress={() => router.push('/safety/sos')} />
        </View>

        {!approved ? (
          <Card>
            <VerificationLock status={verification} />
          </Card>
        ) : best ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push(`/match/${best.id}`)}
            style={styles.hero}
          >
            <ScoreRing score={best.score} />
            <View style={styles.flex}>
              <View style={styles.badge}>
                <AppText variant="caption" weight="heavy" color="warning">
                  Best match
                </AppText>
              </View>
              <AppText variant="h3" color="inverse">
                {displayName(best.student.fullName, connected.has(best.student.id))}
              </AppText>
              <AppText variant="caption" style={{ color: theme.colors.primaryMuted }}>
                {best.student.department} · Semester {best.student.semester}
              </AppText>
            </View>
          </Pressable>
        ) : null}

        <View style={styles.grid}>
          {tiles.map((t) => (
            <Pressable key={t.label} accessibilityRole="button" onPress={() => router.push(t.to)} style={styles.tile}>
              <StatCard label={t.label} value={t.value} icon={t.icon} />
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionRow}>
          <AppText variant="h3" style={styles.flex}>
            Rooms near you
          </AppText>
          <Pressable accessibilityRole="button" hitSlop={12} onPress={() => router.push('/rooms')}>
            <AppText variant="label" color="primary">
              See all
            </AppText>
          </Pressable>
        </View>
        {rooms.slice(0, 2).map((room) => (
          <Card key={room.id} padded={false} style={styles.room}>
            <ListItem
              title={room.title}
              description={`${room.area} · Rs ${room.rentPerBed.toLocaleString()} per bed`}
              iconName="bed-outline"
              chevron
              onPress={() => router.push(`/room/${room.id}`)}
            />
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function IconButton({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.iconButton}>
      <Ionicons name={icon} size={20} color={theme.colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 20, gap: 14, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  flex: { flex: 1 },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 20,
    borderRadius: theme.radius.xl,
    backgroundColor: theme.colors.primary,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 6,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.accentSoft,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: { flexBasis: '45%', flexGrow: 1, flexDirection: 'row' },
  sectionRow: { flexDirection: 'row', alignItems: 'center' },
  room: { paddingHorizontal: 14 },
});
