import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { MapView, Marker } from '@/components/maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button, EmptyState, useToast } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { resolveSos } from '@/store/slices/safetySlice';
import { useTheme } from '@/hooks/use-theme';

export default function SosActive() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const sos = useAppSelector((s) => s.safety.sos);
  const contacts = useAppSelector((s) => s.safety.contacts);

  const toast = useToast();

  const resolve = async () => {
    if (sos) {
      const result = await dispatch(resolveSos(sos.id));
      if (!resolveSos.fulfilled.match(result)) {
        toast.showToast('Could not end the alert. Your contacts still see it. Try again.', 'error');
        return;
      }
    }
    router.replace('/safety');
  };

  if (!sos || sos.status !== 'active') {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <ScreenHeader title="SOS" onBack={() => router.back()} />
        <EmptyState
          icon="shield-checkmark-outline"
          title="No active SOS"
          message="You're safe. No emergency is in progress."
          actionLabel="Back to safety"
          onAction={() => router.replace('/safety')}
        />
      </SafeAreaView>
    );
  }

  const notified = contacts.filter((c) => sos.notifiedContactIds.includes(c.id));
  const hasCoords = typeof sos.latitude === 'number' && typeof sos.longitude === 'number';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="SOS active" onBack={() => router.back()} />

      <View style={styles.mapWrap}>
        {hasCoords ? (
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: sos.latitude as number,
              longitude: sos.longitude as number,
              latitudeDelta: 0.02,
              longitudeDelta: 0.02,
            }}
          >
            <Marker
              coordinate={{
                latitude: sos.latitude as number,
                longitude: sos.longitude as number,
              }}
              title="You are here"
            />
          </MapView>
        ) : (
          <View style={[styles.noMap, { backgroundColor: theme.colors.surfaceSunken }]}>
            <AppText color="muted">Location unavailable</AppText>
          </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <AppText variant="label">Alerts sent to</AppText>
          {notified.length === 0 ? (
            <AppText variant="bodySm" color="muted" style={styles.notified}>
              No contacts were notified.
            </AppText>
          ) : (
            notified.map((contact) => (
              <AppText key={contact.id} variant="bodySm" style={styles.notified}>
                {contact.name} · {contact.phone}
              </AppText>
            ))
          )}
        </Card>

        <Button title="I am safe" size="lg" fullWidth onPress={resolve} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  mapWrap: { height: 260 },
  map: { flex: 1 },
  noMap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  notified: { marginTop: 4 },
});