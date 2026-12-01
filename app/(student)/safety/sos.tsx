import { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, EmptyState } from '@/components/ui';
import { SOSButton } from '@/components/safety';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchContacts, triggerSos } from '@/store/slices/safetySlice';
import type { Coordinates } from '@/types';
import { useTheme } from '@/hooks/use-theme';

export default function SosScreen() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const contacts = useAppSelector((s) => s.safety.contacts);
  const [triggering, setTriggering] = useState(false);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const send = async () => {
    setTriggering(true);
    let coords: Coordinates | undefined;
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.granted) {
        const position = await Location.getCurrentPositionAsync({});
        coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
      }
    } catch {
      // Ignore location failures; SOS still sends without coordinates.
    }
    await dispatch(triggerSos(coords));
    setTriggering(false);
    router.replace('/safety/sos-active');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="SOS" onBack={() => router.back()} />
      <View style={styles.body}>
        {contacts.length === 0 ? (
          <EmptyState
            icon="people-outline"
            title="Add a trusted contact first"
            message="SOS alerts the contacts you trust. Add at least one before sending."
            actionLabel="Add contact"
            onAction={() => router.push('/safety/contacts')}
          />
        ) : (
          <>
            <AppText variant="h2" align="center">
              Hold to send SOS
            </AppText>
            <AppText variant="bodySm" color="muted" align="center">
              Hold for 3 seconds. Your location is shared with {contacts.length} trusted{' '}
              {contacts.length === 1 ? 'contact' : 'contacts'}.
            </AppText>
            <View style={styles.button}>
              <SOSButton onTriggered={send} />
            </View>
            {triggering ? (
              <AppText variant="caption" color="muted" align="center">
                Sending…
              </AppText>
            ) : null}
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  body: { flex: 1, padding: 24, gap: 12, justifyContent: 'center' },
  button: { marginTop: 16 },
});