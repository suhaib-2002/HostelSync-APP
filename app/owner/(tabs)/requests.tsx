import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScreenHeader,
  AppText,
  Card,
  Button,
  StatusPill,
  EmptyState,
  useToast,
} from '@/components/ui';
import { SOSShieldButton } from '@/components/safety';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchBedRequests } from '@/store/slices/requestsSlice';
import { useTheme } from '@/hooks/use-theme';

export default function OwnerRequests() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const bed = useAppSelector((s) => s.requests.bed);

  useEffect(() => {
    dispatch(fetchBedRequests());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Requests"
        right={<SOSShieldButton onPress={() => router.push('/safety/sos')} />}
      />

      {bed.length === 0 ? (
        <EmptyState icon="file-tray-outline" title="No requests" message="Bed requests will appear here." />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {bed.map((request) => (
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
                <AppText variant="caption" color="muted" style={styles.message}>
                  {request.message}
                </AppText>
              ) : null}
              {request.status === 'pending' ? (
                <View style={styles.actions}>
                  <Button
                    title="Accept"
                    size="sm"
                    onPress={() => toast.showToast('Request accepted', 'success')}
                  />
                  <Button
                    title="Decline"
                    size="sm"
                    variant="outline"
                    onPress={() => toast.showToast('Request declined', 'info')}
                  />
                </View>
              ) : null}
            </Card>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  message: { marginTop: 4 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 12 },
});