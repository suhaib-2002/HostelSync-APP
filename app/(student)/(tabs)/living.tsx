import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScreenHeader,
  AppText,
  StatCard,
  Card,
  ListItem,
  StatusPill,
  Skeleton,
} from '@/components/ui';
import { SOSShieldButton } from '@/components/safety';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchLivingHub } from '@/store/slices/livingSlice';
import { useTheme } from '@/hooks/use-theme';
import type { AgreementStatus } from '@/types';

const AGREEMENT_LABEL: Record<AgreementStatus, string> = {
  draft: 'Draft',
  pending_signature: 'Pending',
  signed: 'Signed',
};

export default function LivingHub() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { hub, status } = useAppSelector((s) => s.living);

  useEffect(() => {
    dispatch(fetchLivingHub());
  }, [dispatch]);

  const choresLeft = hub?.chores.filter((c) => !c.done).length ?? 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Living"
        subtitle="Settle in with your roommate"
        right={<SOSShieldButton onPress={() => router.push('/safety/sos')} />}
      />

      {status === 'loading' && !hub ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={100} />
          <Skeleton width="100%" height={200} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.stats}>
            <StatCard label="Chores left" value={choresLeft} icon="list-outline" />
            <StatCard label="Balance" value={`Rs ${hub?.balance ?? 0}`} icon="wallet-outline" />
          </View>

          <Card>
            <View style={styles.row}>
              <AppText variant="label">Roommate agreement</AppText>
              <StatusPill
                label={hub ? AGREEMENT_LABEL[hub.agreement.status] : 'Draft'}
                tone={hub?.agreement.status === 'signed' ? 'success' : 'warning'}
              />
            </View>
          </Card>

          <Card padded={false} style={styles.card}>
            <ListItem
              title="Confirm move-in"
              iconName="home-outline"
              chevron
              onPress={() => router.push('/living/confirm-move-in')}
            />
            <ListItem
              title="Roommate agreement"
              iconName="document-text-outline"
              chevron
              onPress={() => router.push('/living/agreement/questions')}
            />
            <ListItem
              title="Chore rota"
              iconName="list-outline"
              chevron
              onPress={() => router.push('/living/chores')}
            />
            <ListItem
              title="Shared bills"
              iconName="wallet-outline"
              chevron
              onPress={() => router.push('/living/bills')}
            />
            <ListItem
              title="Check-in"
              iconName="happy-outline"
              chevron
              onPress={() => router.push('/living/checkin')}
            />
            <ListItem
              title="Swap / rematch"
              iconName="swap-horizontal-outline"
              chevron
              onPress={() => router.push('/living/swap/new')}
            />
            <ListItem
              title="Conflict help"
              iconName="help-buoy-outline"
              chevron
              onPress={() => router.push('/living/conflict-help')}
            />
          </Card>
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
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  card: { overflow: 'hidden' },
});