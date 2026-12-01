import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export type StatusPillTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'primary';

export interface StatusPillProps {
  label: string;
  tone?: StatusPillTone;
  icon?: keyof typeof Ionicons.glyphMap;
  solid?: boolean;
}

const toneMap = (t: ReturnType<typeof useTheme>, tone: StatusPillTone) => {
  switch (tone) {
    case 'success':
      return { bg: t.colors.successSoft, fg: t.colors.success, solid: t.colors.success };
    case 'warning':
      return { bg: t.colors.warningSoft, fg: t.colors.warning, solid: t.colors.warning };
    case 'danger':
      return { bg: t.colors.dangerSoft, fg: t.colors.danger, solid: t.colors.danger };
    case 'info':
      return { bg: t.colors.primarySoft, fg: t.colors.primary, solid: t.colors.primary };
    case 'primary':
      return { bg: t.colors.primary, fg: t.colors.textOnPrimary, solid: t.colors.primary };
    default:
      return { bg: t.colors.surfaceAlt, fg: t.colors.textMuted, solid: t.colors.textMuted };
  }
};

/**
 * Small pill used for statuses ("Verified", "Pending", "New", "Pending")
 * and match-score badges with a solid fill variant.
 */
export function StatusPill({ label, tone = 'neutral', icon, solid = false }: StatusPillProps) {
  const theme = useTheme();
  const colors = toneMap(theme, tone);
  const bg = solid ? colors.solid : colors.bg;
  const fg = solid ? theme.colors.textOnPrimary : colors.fg;

  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: bg,
          borderRadius: theme.radius.round,
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: theme.spacing.xs,
        },
      ]}
    >
      {icon ? <Ionicons name={icon} size={12} color={fg} style={styles.icon} /> : null}
      <AppText variant="caption" weight="semibold" style={{ color: fg }}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  icon: { marginRight: 4 },
});