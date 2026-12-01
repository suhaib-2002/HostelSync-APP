import { useEffect } from 'react';
import { View, FlatList, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader, AppText, Card, Button, EmptyState, Skeleton } from '@/components/ui';
import { MatchCard, VerificationLock } from '@/components/matching';
import { useConnectedIds } from '@/hooks/use-connection';
import { displayName } from '@/utils/privacy';
import { SOSShieldButton } from '@/components/safety';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMatches } from '@/store/slices/matchesSlice';
import { fetchContacts } from '@/store/slices/safetySlice';
import { useTheme } from '@/hooks/use-theme';
import type { Match } from '@/types';

export default function MatchesTab() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((s) => s.matches);
  const matchFilters = useAppSelector((s) => s.filters.match);
  const contacts = useAppSelector((s) => s.safety.contacts);
  const verification = useAppSelector((s) => s.auth.verification);
  const connected = useConnectedIds();

  useEffect(() => {
    dispatch(fetchMatches(matchFilters));
  }, [dispatch, matchFilters]);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const header = (
    <View>
      {contacts.length === 0 ? (
        <Card style={styles.contactCard}>
          <View style={styles.contactRow}>
            <Ionicons name="shield-checkmark-outline" size={22} color={theme.colors.primary} />
            <View style={styles.contactText}>
              <AppText variant="label">Add a trusted contact</AppText>
              <AppText variant="caption" color="muted">
                So SOS can alert someone you trust.
              </AppText>
            </View>
          </View>
          <Button
            title="Add trusted contact"
            variant="outline"
            size="sm"
            onPress={() => router.push('/safety/contacts')}
          />
        </Card>
      ) : null}
    </View>
  );

  if (verification !== 'approved') {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <ScreenHeader title="Matches" right={<SOSShieldButton onPress={() => router.push('/safety/sos')} />} />
        <VerificationLock status={verification} />
      </SafeAreaView>
    );
  }

  if (status === 'loading' && items.length === 0) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <ScreenHeader
          title="Matches"
          right={
            <View style={styles.headerActions}>
              <Pressable hitSlop={8} onPress={() => router.push('/match-filters')}>
                <Ionicons name="options-outline" size={22} color={theme.colors.text} />
              </Pressable>
              <SOSShieldButton onPress={() => router.push('/safety/sos')} />
            </View>
          }
        />
        <View style={styles.body}>
          {header}
          <Skeleton width="100%" height={120} />
          <Skeleton width="100%" height={120} />
          <Skeleton width="100%" height={120} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Matches"
        subtitle={`${items.length} compatible`}
        right={
          <View style={styles.headerActions}>
            <Pressable hitSlop={8} onPress={() => router.push('/match-filters')}>
              <Ionicons name="options-outline" size={22} color={theme.colors.text} />
            </Pressable>
            <SOSShieldButton onPress={() => router.push('/safety/sos')} />
          </View>
        }
      />
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <EmptyState
            icon="people-outline"
            title="No matches yet"
            message="Complete your profile and preferences to see compatible roommates."
            actionLabel="Adjust filters"
            onAction={() => router.push('/match-filters')}
          />
        }
        renderItem={({ item }: { item: Match }) => (
          <MatchCard
            name={displayName(item.student.fullName, connected.has(item.student.id))}
            age={item.student.age}
            photo={
              connected.has(item.student.id) && item.student.avatarUrl
                ? { uri: item.student.avatarUrl }
                : undefined
            }
            score={item.score}
            verified={item.verified}
            headline={item.student.department}
            area={item.student.hostelArea ?? item.student.city}
            tags={item.reasons.map((r) => r.label)}
            onPress={() => router.push(`/match/${item.id}`)}
            style={styles.card}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  body: { flex: 1, padding: 16, gap: 12 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  list: { padding: 16, gap: 12, paddingBottom: 32 },
  card: { marginBottom: 0 },
  contactCard: { marginBottom: 4 },
  contactRow: { flexDirection: 'row', alignItems: 'center' },
  contactText: { flex: 1, marginLeft: 12 },
});