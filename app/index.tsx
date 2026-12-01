import { useEffect, useState } from 'react';
import { Redirect, type Href } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { BrandMark } from '@/components/layouts/BrandMark';
import { useSessionGate } from '@/hooks/use-session-gate';
import { theme } from '@/theme';

/**
 * Splash (screen 01). Shows the brand briefly, then redirects to the correct
 * area based on the session (auth / student setup / owner setup / tabs).
 */
export default function Index() {
  const target = useSessionGate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 600);
    return () => clearTimeout(timer);
  }, []);

  if (ready) return <Redirect href={target as Href} />;

  return (
    <View style={styles.container}>
      <BrandMark />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
  },
});
