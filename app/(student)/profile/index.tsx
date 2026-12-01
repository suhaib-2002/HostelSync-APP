import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScreenHeader,
  AppText,
  Card,
  Button,
  Avatar,
  StatusPill,
  ListItem,
  Skeleton,
  EmptyState,
} from '@/components/ui';
import { SOSShieldButton } from '@/components/safety';
import { CLEANLINESS_OPTIONS, STUDY_STYLE_OPTIONS, labelFor } from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMyProfile } from '@/store/slices/profileSlice';
import { useTheme } from '@/hooks/use-theme';

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <AppText variant="caption" color="muted">
        {label}
      </AppText>
      <AppText variant="label" numberOfLines={1}>
        {value}
      </AppText>
    </View>
  );
}

export default function ProfileTab() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { me, status } = useAppSelector((s) => s.profile);

  useEffect(() => {
    dispatch(fetchMyProfile());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Profile"
        onBack={() => router.back()}
        right={<SOSShieldButton onPress={() => router.push('/safety/sos')} />}
      />

      {status === 'loading' && !me ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={130} />
          <Skeleton width="100%" height={180} />
        </View>
      ) : me ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Card>
            <View style={styles.top}>
              <Avatar
                uri={me.photoUrl ? { uri: me.photoUrl } : me.avatarUrl ? { uri: me.avatarUrl } : undefined}
                name={me.fullName}
                sizePreset="lg"
                verified={me.verified}
              />
              <View style={styles.identity}>
                <AppText variant="h3">
                  {me.fullName}
                  {me.age ? `, ${me.age}` : ''}
                </AppText>
                <AppText variant="bodySm" color="muted">
                  {me.department} · Semester {me.semester}
                </AppText>
                <AppText variant="caption" color="muted">
                  {me.hostelArea ? `${me.hostelArea}, ` : ''}
                  {me.city}
                </AppText>
              </View>
              {me.verified ? (
                <StatusPill label="Verified" tone="success" />
              ) : (
                <StatusPill label="Pending" tone="warning" />
              )}
            </View>

            <View style={styles.stats}>
              <Stat label="Budget" value={`Rs ${me.monthlyBudget.toLocaleString()}`} />
              <Stat label="Study" value={labelFor(STUDY_STYLE_OPTIONS, me.lifestyle.studyStyle)} />
              <Stat
                label="Cleanliness"
                value={labelFor(CLEANLINESS_OPTIONS, me.lifestyle.cleanliness)}
              />
            </View>
          </Card>

          {me.bio ? (
            <AppText variant="bodySm" color="muted">
              {me.bio}
            </AppText>
          ) : null}

          <View style={styles.row}>
            <Button
              title="Edit profile"
              variant="outline"
              style={styles.flex}
              onPress={() => router.push('/profile/edit')}
            />
            <Button
              title="Settings"
              variant="outline"
              style={styles.flex}
              onPress={() => router.push('/settings')}
            />
          </View>

          <Card padded={false} style={styles.card}>
            <ListItem
              title="Saved rooms"
              iconName="heart-outline"
              chevron
              onPress={() => router.push('/saved-rooms')}
            />
            <ListItem
              title="Safety"
              iconName="shield-checkmark-outline"
              chevron
              onPress={() => router.push('/safety')}
            />
            <ListItem
              title="Help & about"
              iconName="help-circle-outline"
              chevron
              onPress={() => router.push('/help')}
            />
          </Card>
        </ScrollView>
      ) : (
        <EmptyState
          icon="person-outline"
          title="No profile yet"
          message="Complete your profile to see it here."
          actionLabel="Set up profile"
          onAction={() => router.replace('/setup/basics')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  loading: { padding: 16, gap: 12 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  top: { flexDirection: 'row', alignItems: 'center' },
  identity: { flex: 1, marginLeft: 12 },
  stats: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E1E3F0',
  },
  stat: { flex: 1 },
  row: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
  card: { overflow: 'hidden' },
});