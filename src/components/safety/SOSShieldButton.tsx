import { Pressable, StyleSheet, type StyleProp, type ViewStyle, type PressableProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';

export interface SOSShieldButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  onPress: () => void;
  /** Outer dimension in px. Defaults to 44 (minimum touch target). */
  size?: number;
  iconSize?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Compact shield button shown in the top-right of main screen headers. A single
 * tap opens the SOS screen, where a hold is required to actually send an alert.
 *
 * Red is used here because this is an SOS control, which is the only place the
 * danger colour is allowed per the design system.
 */
export function SOSShieldButton({
  onPress,
  size = 44,
  iconSize = 22,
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
          borderRadius: theme.radius.round,
          backgroundColor: theme.colors.dangerSoft,
          opacity: disabled ? 0.5 : state.pressed ? 0.75 : 1,
        },
        style,
      ]}
      {...rest}
    >
      <Ionicons name="shield" size={iconSize} color={theme.colors.danger} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});