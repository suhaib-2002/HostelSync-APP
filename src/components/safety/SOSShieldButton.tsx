import { Pressable, StyleSheet, type StyleProp, type ViewStyle, type PressableProps } from 'react-native';
import { AppText } from '@/components/ui/AppText';
import { useTheme } from '@/hooks/use-theme';

export interface SOSShieldButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  onPress: () => void;
  /** Outer dimension in px. Defaults to 44 (minimum touch target). */
  size?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Compact SOS button shown in the top-right of main screen headers. A single
 * tap opens the SOS screen, where a hold is required to actually send an alert.
 *
 * Red is used here because this is an SOS control, which is the only place the
 * danger colour is allowed per the design system.
 */
export function SOSShieldButton({
  onPress,
  size = 44,
  disabled = false,
  style,
  ...rest
}: SOSShieldButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="SOS emergency"
      accessibilityHint="Opens the emergency SOS screen"
      disabled={disabled}
      onPress={onPress}
      style={(state) => [
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: 14,
          backgroundColor: theme.colors.danger,
          opacity: disabled ? 0.5 : state.pressed ? 0.75 : 1,
        },
        style,
      ]}
      {...rest}
    >
      <AppText variant="caption" weight="heavy" color="inverse">
        SOS
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});