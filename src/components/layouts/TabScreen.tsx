import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenHeader, AppText } from '@/components/ui';
import { SOSShieldButton } from '@/components/safety';
import { useTheme } from '@/hooks/use-theme';

export interface TabScreenProps {
  title: string;
  subtitle?: string;
}

/**
 * Placeholder for a bottom-tab screen. Includes the standard header with the SOS
 * shield (a requirement on all main screens) and a centred placeholder body.
 */
export function TabScreen({ title, subtitle }: TabScreenProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScreenHeader
        title={title}
        subtitle={subtitle}
        right={<SOSShieldButton onPress={() => router.push('/safety/sos')} />}
      />
      <View style={styles.body}>
        <AppText variant="h2" align="center">
          {title}
        </AppText>
        <AppText variant="bodySm" color="muted" align="center" style={styles.sub}>
          Tab placeholder — wire up in a later step.
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
});