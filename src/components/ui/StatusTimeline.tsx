import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export type TimelineStepStatus = 'done' | 'current' | 'pending' | 'error';

export interface TimelineStep {
  key: string;
  label: string;
  description?: string;
  status: TimelineStepStatus;
}

export interface StatusTimelineProps {
  steps: TimelineStep[];
}

/**
 * Vertical status timeline for verification flows (e.g. Submitted → Under review
 * → Approved). Each step is colour-coded and connected by a line; the current
 * step is emphasised.
 */
export function StatusTimeline({ steps }: StatusTimelineProps) {
  const theme = useTheme();

  const dotColors: Record<TimelineStepStatus, string> = {
    done: theme.colors.success,
    current: theme.colors.primary,
    pending: theme.colors.borderStrong,
    error: theme.colors.danger,
  };

  const labelColor = (status: TimelineStepStatus) =>
    status === 'pending' ? theme.colors.textMuted : theme.colors.text;

  const dotIcon: Record<TimelineStepStatus, keyof typeof Ionicons.glyphMap | null> = {
    done: 'checkmark',
    current: null,
    pending: null,
    error: 'close',
  };

  return (
    <View>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const color = dotColors[step.status];
        const icon = dotIcon[step.status];

        return (
          <View key={step.key} style={styles.row}>
            <View style={styles.rail}>
              <View
                style={[
                  styles.dot,
                  {
                    borderColor: color,
                    borderWidth: 2,
                    backgroundColor: step.status === 'current' ? color : theme.colors.surface,
                  },
                ]}
              >
                {icon ? <Ionicons name={icon} size={12} color={theme.colors.textOnPrimary} /> : null}
              </View>
              {!isLast ? (
                <View
                  style={[
                    styles.line,
                    { backgroundColor: step.status === 'done' ? theme.colors.success : theme.colors.border },
                  ]}
                />
              ) : null}
            </View>

            <View style={[styles.content, isLast ? null : styles.contentSpaced]}>
              <AppText variant="body" weight={step.status === 'current' ? 'semibold' : 'medium'} style={{ color: labelColor(step.status) }}>
                {step.label}
              </AppText>
              {step.description ? (
                <AppText variant="caption" color="muted" style={styles.description}>
                  {step.description}
                </AppText>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  rail: {
    width: 28,
    alignItems: 'center',
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    flex: 1,
    width: 2,
    marginVertical: 2,
  },
  content: {
    flex: 1,
    paddingBottom: 4,
  },
  contentSpaced: {
    paddingBottom: 20,
  },
  description: {
    marginTop: 2,
  },
});