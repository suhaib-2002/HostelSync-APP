import { useEffect, useState } from 'react';
import { Linking, ScrollView, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, EmptyState, Button, Card } from '@/components/ui';
import { SOSButton } from '@/components/safety';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchContacts, triggerSos } from '@/store/slices/safetySlice';
import type { Coordinates } from '@/types';
import { theme } from '@/theme';

type Phase = 'ready' | 'sending' | 'failed';

export default function SosScreen() {
  const dispatch = useAppDispatch();
  const contacts = useAppSelector((s) => s.safety.contacts);
  const [phase, setPhase] = useState<Phase>('ready');
  const [coords, setCoords] = useState<Coordinates | undefined>();
  const [noLocation, setNoLocation] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const locate = async (): Promise<Coordinates | undefined> => {
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) return undefined;
      // Do not let a slow GPS fix delay the alert.
      const position = await Promise.race([
        Location.getCurrentPositionAsync({}),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000)),
      ]);
      if (!position) return undefined;
      return { latitude: position.coords.latitude, longitude: position.coords.longitude };
    } catch {
      return undefined;
    }
  };

  const send = async () => {
    setPhase('sending');
    const here = await locate();
    setCoords(here);
    setNoLocation(!here);
    const result = await dispatch(triggerSos(here));
    if (triggerSos.fulfilled.match(result)) {
      router.replace('/safety/sos-active');
    } else {
      setPhase('failed');
      setAttempt((n) => n + 1);
    }
  };

  const open = (url: string) => {
    void Linking.openURL(url).catch(() => undefined);
  };

  const smsFallback = () => {
    const where = coords
      ? ` https://maps.google.com/?q=${coords.latitude},${coords.longitude}`
      : '';
    const body = encodeURIComponent(`SOS: I need help.${where}`);
    open(`sms:${contacts.map((c) => c.phone.replace(/\s/g, '')).join(',')}?body=${body}`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Emergency" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.body}>
        {phase === 'failed' ? (
          <Card borderColor={theme.colors.danger} style={styles.group}>
            <AppText variant="h2" color="danger" align="center" accessibilityRole="alert">
              Alert NOT sent
            </AppText>
            <AppText variant="bodySm" align="center">
              No one has been told. Call for help now, or try again.
            </AppText>
            <Button title="Send by phone SMS" size="lg" fullWidth disabled={contacts.length === 0} onPress={smsFallback} />
          </Card>
        ) : null}

        {contacts.length === 0 ? (
          <EmptyState
            icon="people-outline"
            title="Add a trusted contact first"
            message="SOS alerts the contacts you trust. You can still call for help below."
            actionLabel="Add contact"
            onAction={() => router.push('/safety/contacts')}
          />
        ) : (
          <View style={styles.group}>
            <AppText variant="h2" align="center">
              {phase === 'failed' ? 'Hold to try again' : 'Hold to send SOS'}
            </AppText>
            <AppText variant="bodySm" color="muted" align="center">
              Hold for 3 seconds. Your location is shared with {contacts.length} trusted{' '}
              {contacts.length === 1 ? 'contact' : 'contacts'}.
            </AppText>
            {/* A new key resets the hold button after each failed attempt. */}
            <SOSButton key={attempt} onTriggered={send} />
            {phase === 'sending' ? (
              <AppText variant="label" align="center">
                Sending…
              </AppText>
            ) : null}
          </View>
        )}

        {noLocation && phase === 'failed' ? (
          <AppText variant="caption" color="warning" align="center">
            Location is unavailable. Check location permission and GPS.
          </AppText>
        ) : null}

        <View style={styles.calls}>
          <Button title="Call Police 15" variant="outline" style={styles.call} onPress={() => open('tel:15')} />
          <Button title="Call Rescue 1122" variant="outline" style={styles.call} onPress={() => open('tel:1122')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  body: { flexGrow: 1, padding: 24, gap: 16, justifyContent: 'center' },
  group: { gap: 12 },
  calls: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  call: { flexGrow: 1 },
});
