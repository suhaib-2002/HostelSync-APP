import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button, StatusPill, Skeleton } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchConnectRequests, fetchBedRequests, respondConnect } from '@/store/slices/requestsSlice';
import { useTheme } from '@/hooks/use-theme';

export default function Requests() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { connect, bed, status } = useAppSelector((s) => s.requests);

  useEffect(() => {
    dispatch(fetchConnectRequests());
    dispatch(fetchBedRequests());
  }, [dispatch]);

  const loading = status === 'loading' && connect.length === 0 && bed.length === 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Requests" onBack={() => router.back()} />
      {loading ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={96} />
          <Skeleton width="100%" height={96} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <AppText variant="h3">Connection requests</AppText>
          {connect.length === 0 ? (
            <Card>
              <AppText variant="bodySm" color="muted">
                No connection requests.
              </AppText>
            </Card>
          ) : (
            connect.map((request) => (
              <Card key={request.id}>
                <AppText variant="label">From student {request.fromUserId}</AppText>
                {request.message ? (
                  <AppText variant="bodySm" color="muted" style={styles.message}>
                    {request.message}
                  </AppText>
                ) : null}
                <View style={styles.actions}>
                  <Button
                    title="Accept"
                    size="sm"
                    onPress={() => dispatch(respondConnect({ id: request.id, accept: true }))}
                  />
                  <Button
                    title="Decline"
                    size="sm"
                    variant="outline"
                    onPress={() => dispatch(respondConnect({ id: request.id, accept: false }))}
                  />
                </View>
              </Card>
            ))
          )}

          <AppText variant="h3" style={styles.sectionTitle}>
            Your bed requests
          </AppText>
          {bed.length === 0 ? (
            <Card>
              <AppText variant="bodySm" color="muted">
                No bed requests yet.
              </AppText>
            </Card>
          ) : (
            bed.map((request) => (
              <Card key={request.id}>
                <View style={styles.row}>
                  <AppText variant="label">Room {request.roomId}</AppText>
                  <StatusPill
                    label={request.status}
                    tone={
                      request.status === 'accepted'
                        ? 'success'
                        : request.status === 'declined'
                          ? 'danger'
                          : 'warning'
                    }
                  />
                </View>
                {request.message ? (
                  <AppText variant="caption" color="muted">
                    {request.message}
                  </AppText>
                ) : null}
              </Card>
            ))
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  loading: { padding: 16, gap: 12 },
  message: { marginTop: 4 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 12 },
  sectionTitle: { marginTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});