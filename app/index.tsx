import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { AppText } from '@/components/ui';
import { useSessionGate } from '@/hooks/use-session-gate';
import { useTheme } from '@/hooks/use-theme';

/**
 * Splash (screen 01). Shows the brand briefly, then redirects to the correct
 * area based on the session (auth / student setup / owner setup / tabs).
 */
export default function Index() {
  const theme = useTheme();
  const target = useSessionGate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 600);
    return () => clearTimeout(timer);
  }, []);

  if (ready) return <Redirect href={target} />;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppText variant="h1" color="primary">
        HostelSync
      </AppText>
      <AppText variant="bodySm" color="muted" style={styles.tagline}>
        Find your people. Find your place.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagline: {
    marginTop: 8,
  },
});