import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface StepProgressProps {
  current: number;
  total: number;
  label?: string;
}

/**
 * Linear progress indicator with a "Step X of Y" caption. Used by the
 * 4-step profile wizard and verification flows.
 */
export function StepProgress({ current, total, label }: StepProgressProps) {
  const theme = useTheme();
  const safeCurrent = Math.min(Math.max(current, 1), total);
  const ratio = total > 0 ? safeCurrent / total : 0;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <AppText variant="label" color="muted">
          {label ?? `Step ${safeCurrent} of ${total}`}
        </AppText>
        <AppText variant="label" color="primary" weight="semibold">
          {Math.round(ratio * 100)}%
        </AppText>
      </View>
      <View
        style={[
          styles.track,
          {
            backgroundColor: theme.colors.surfaceSunken,
            borderRadius: theme.radius.round,
          },
        ]}
      >
        <View
          style={{
            width: `${ratio * 100}%`,
            backgroundColor: theme.colors.primary,
            borderRadius: theme.radius.round,
            height: '100%',
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  track: {
    height: 8,
    width: '100%',
    overflow: 'hidden',
  },
});