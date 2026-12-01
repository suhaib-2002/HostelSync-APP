import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from '@/components/ui/AppText';

export type VerifiedTone = 'success' | 'primary';

export interface VerifiedBadgeProps {
  /** Text label. Omit with `compact` for an icon-only badge. */
  label?: string;
  /** Icon-only rendering (e.g. for tight rows or over avatars). */
  compact?: boolean;
  size?: 'sm' | 'md';
  tone?: VerifiedTone;
  style?: StyleProp<ViewStyle>;
}

/**
 * Small "verified" indicator. Uses a check-circle glyph so verification is
 * communicated by both shape and colour.
 */
export function VerifiedBadge({
  label = 'Verified',
  compact = false,
  size = 'sm',
  tone = 'success',
  style,
}: VerifiedBadgeProps) {
  const theme = useTheme();

  const palette =
    tone === 'primary'
      ? { bg: theme.colors.primarySoft, fg: theme.colors.primary }
      : { bg: theme.colors.successSoft, fg: theme.colors.success };

  const iconSize = size === 'sm' ? 14 : 18;

  if (compact) {
    return (
      <View
        accessibilityLabel="Verified"
        style={[
          styles.iconWrap,
          { backgroundColor: palette.bg, borderRadius: theme.radius.round },
          style,
        ]}
      >
        <Ionicons name="checkmark-circle" size={iconSize} color={palette.fg} />
      </View>
    );
  }

  return (
    <View
      accessibilityLabel={label}
      style={[
        styles.pill,
        {
          backgroundColor: palette.bg,
          borderRadius: theme.radius.round,
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: size === 'sm' ? 2 : theme.spacing.xs,
        },
        style,
      ]}
    >
      <Ionicons name="checkmark-circle" size={iconSize} color={palette.fg} style={styles.icon} />
      <AppText variant="caption" weight="semibold" style={{ color: palette.fg }}>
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
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  icon: { marginRight: 4 },
});