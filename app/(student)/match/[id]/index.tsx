import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  ScreenHeader,
  AppText,
  Card,
  Button,
  Chip,
  Avatar,
  EmptyState,
  Skeleton,
} from '@/components/ui';
import { ScoreBadge, VerifiedBadge, LifestyleGraph, VerificationLock } from '@/components/matching';
import { fetchMyProfile } from '@/store/slices/profileSlice';
import { useConnectedIds } from '@/hooks/use-connection';
import { displayName } from '@/utils/privacy';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMatches } from '@/store/slices/matchesSlice';
import { useTheme } from '@/hooks/use-theme';

const TALK_POINTS = [
  'Sleep & wake times',
  'Guests & visitors',
  'Noise & study hours',
  'Cleaning split',
  'Rent & bills',
];

export default function MatchDetail() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();

  const status = useAppSelector((s) => s.matches.status);
  const match = useAppSelector((s) => s.matches.items.find((m) => m.id === id));

  const me = useAppSelector((s) => s.profile.me);
  const verification = useAppSelector((s) => s.auth.verification);
  const connected = useConnectedIds();

  useEffect(() => {
    dispatch(fetchMatches());
    dispatch(fetchMyProfile());
  }, [dispatch]);

  if (verification !== 'approved') {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <ScreenHeader title="Match" onBack={() => router.back()} />
        <VerificationLock status={verification} />
      </SafeAreaView>
    );
  }

  if (!match) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <ScreenHeader title="Match" onBack={() => router.back()} />
        {status === 'loading' ? (
          <View style={styles.loading}>
            <Skeleton width="100%" height={140} />
            <Skeleton width="100%" height={100} />
          </View>
        ) : (
          <EmptyState icon="person-remove-outline" title="Match not found" />
        )}
      </SafeAreaView>
    );
  }

  const isConnected = connected.has(match.student.id);
  const name = displayName(match.student.fullName, isConnected);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Match detail" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <View style={styles.topRow}>
            <Avatar
              uri={
                isConnected && match.student.avatarUrl ? { uri: match.student.avatarUrl } : undefined
              }
              name={name}
              sizePreset="lg"
              verified={match.verified}
            />
            <View style={styles.identity}>
              <View style={styles.nameRow}>
                <AppText variant="h3">
                  {name}
                  {match.student.age ? `, ${match.student.age}` : ''}
                </AppText>
                {match.verified ? <VerifiedBadge compact /> : null}
              </View>
              <AppText variant="bodySm" color="muted">
                {match.student.department}
                {match.student.hostelArea ? ` · ${match.student.hostelArea}` : ''}
              </AppText>
            </View>
            <ScoreBadge score={match.score} size="lg" />
          </View>
        </Card>

        {me ? (
          <LifestyleGraph
            mine={me.lifestyle}
            theirs={match.student.lifestyle}
            theirName={name.split(' ')[0] ?? name}
          />
        ) : null}

        <AppText variant="h3">Why you match</AppText>
        <Card padded={false} style={styles.card}>
          {match.reasons.map((reason, i) => (
            <View key={i} style={[styles.reasonRow, i > 0 && styles.divider]}>
              <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
              <View style={styles.reasonText}>
                <AppText variant="bodySm" weight="medium">
                  {reason.label}
                </AppText>
                {reason.detail ? (
                  <AppText variant="caption" color="muted">
                    {reason.detail}
                  </AppText>
                ) : null}
              </View>
            </View>
          ))}
        </Card>

        {match.issues.length > 0 ? (
          <>
            <AppText variant="h3">Possible issues</AppText>
            <Card padded={false} style={styles.card}>
              {match.issues.map((issue, i) => (
                <View key={i} style={[styles.reasonRow, i > 0 && styles.divider]}>
                  <Ionicons name="alert-circle-outline" size={20} color={theme.colors.warning} />
                  <View style={styles.reasonText}>
                    <AppText variant="bodySm" weight="medium">
                      {issue.label}
                    </AppText>
                    {issue.detail ? (
                      <AppText variant="caption" color="muted">
                        {issue.detail}
                      </AppText>
                    ) : null}
                  </View>
                </View>
              ))}
            </Card>
          </>
        ) : null}

        <AppText variant="h3">Talk before moving in</AppText>
        <View style={styles.chips}>
          {TALK_POINTS.map((point) => (
            <Chip key={point} label={point} variant="soft" />
          ))}
        </View>

        <Card style={styles.privacy}>
          <View style={styles.privacyRow}>
            <Ionicons name="lock-closed-outline" size={18} color={theme.colors.textMuted} />
            <AppText variant="caption" color="muted" style={styles.privacyText}>
              Phone number and photos stay hidden until you both accept a connection.
            </AppText>
          </View>
        </Card>

        <Button title="Connect" size="lg" fullWidth onPress={() => router.push(`/connect/${match.id}`)} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  loading: { padding: 16, gap: 12 },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  identity: { flex: 1, marginLeft: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  card: { overflow: 'hidden' },
  reasonRow: { flexDirection: 'row', alignItems: 'flex-start', padding: 14 },
  divider: { borderTopWidth: 1, borderTopColor: '#E1E3F0' },
  reasonText: { flex: 1, marginLeft: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  privacy: { backgroundColor: '#ECEDF6' },
  privacyRow: { flexDirection: 'row', alignItems: 'flex-start' },
  privacyText: { flex: 1, marginLeft: 8 },
});