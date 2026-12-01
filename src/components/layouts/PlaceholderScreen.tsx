import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenHeader, AppText, Button } from '@/components/ui';
import { SOSShieldButton } from '@/components/safety';
import { useTheme } from '@/hooks/use-theme';

export interface PlaceholderScreenProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  /** Show the SOS shield in the header (main logged-in screens). */
  sos?: boolean;
  /** Offer a shortcut back to the student home. */
  showHome?: boolean;
}

/**
 * Generic placeholder used by every route in the navigation skeleton. Keeps all
 * screens navigable and consistently styled (header + empty body) until the real
 * UI is built step by step.
 */
export function PlaceholderScreen({
  title,
  subtitle,
  showBack = true,
  sos = false,
  showHome = false,
}: PlaceholderScreenProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScreenHeader
        title={title}
        onBack={showBack ? () => router.back() : undefined}
        right={sos ? <SOSShieldButton onPress={() => router.push('/safety/sos')} /> : undefined}
      />
      <View style={styles.body}>
        <AppText variant="h2" align="center">
          {title}
        </AppText>
        <AppText variant="bodySm" color="muted" align="center" style={styles.sub}>
          {subtitle ?? 'This screen is part of the navigation skeleton.'}
        </AppText>
        {showHome ? (
          <Button
            title="Back to matches"
            variant="outline"
            onPress={() => router.replace('/matches')}
            style={styles.homeBtn}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  sub: {
    marginTop: 8,
  },
  homeBtn: {
    marginTop: 24,
  },
});