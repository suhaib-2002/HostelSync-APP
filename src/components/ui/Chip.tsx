import React from 'react';
import {
  Pressable,
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
  type PressableProps,
} from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export type ChipVariant = 'solid' | 'outline' | 'soft';
export type ChipColor = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'accent';
export type ChipSize = 'sm' | 'md';

export interface ChipProps extends Omit<PressableProps, 'children'> {
  label: string;
  selected?: boolean;
  variant?: ChipVariant;
  color?: ChipColor;
  size?: ChipSize;
  icon?: React.ReactNode;
  onPress?: PressableProps['onPress'];
  style?: StyleProp<ViewStyle>;
}

const colorResolver = (t: ReturnType<typeof useTheme>, color: ChipColor) => {
  const palette = {
    default: t.colors.surfaceAlt,
    primary: t.colors.primarySoft,
    success: t.colors.successSoft,
    warning: t.colors.warningSoft,
    danger: t.colors.dangerSoft,
    accent: t.colors.accentSoft,
  }[color];
  const border = {
    default: t.colors.border,
    primary: t.colors.primary,
    success: t.colors.success,
    warning: t.colors.warning,
    danger: t.colors.danger,
    accent: t.colors.accent,
  }[color];
  return { palette, border };
};

export function Chip({
  label,
  selected = false,
  variant = 'outline',
  color = 'default',
  size = 'md',
  icon,
  onPress,
  style,
  ...rest
}: ChipProps) {
  const theme = useTheme();
  const { palette, border } = colorResolver(theme, color);

  const bg =
    variant === 'solid'
      ? selected
        ? theme.colors.primary
        : theme.colors.surfaceSunken
      : variant === 'soft'
        ? palette
        : selected
          ? theme.colors.primary
          : theme.colors.surface;

  const fg =
    selected && variant !== 'soft' ? theme.colors.textOnPrimary : theme.colors.text;
  const borderColor = variant === 'outline' && !selected ? theme.colors.border : border;

  const paddingV = size === 'sm' ? theme.spacing.xs : theme.spacing.sm;
  const paddingH = size === 'sm' ? theme.spacing.md : theme.spacing.lg;
  const textVariant = size === 'sm' ? 'caption' : 'label';

  const content = (
    <>
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <AppText variant={textVariant} weight="semibold" style={{ color: fg }}>
        {label}
      </AppText>
    </>
  );

  if (!onPress) {
    return (
      <View
        style={[
          styles.chip,
          {
            backgroundColor: bg,
            borderColor,
            paddingVertical: paddingV,
            paddingHorizontal: paddingH,
            borderRadius: 14,
            borderWidth: 1,
          },
          style,
        ]}
      >
        {content}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={(state) => [
        styles.chip,
        {
          backgroundColor: bg,
          borderColor,
          paddingVertical: paddingV,
          paddingHorizontal: paddingH,
          borderRadius: 14,
          borderWidth: 1,
          minHeight: size === 'sm' ? 32 : 44,
          opacity: state.pressed ? 0.8 : 1,
        },
        style,
      ]}
      {...rest}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  icon: { marginRight: 6, alignItems: 'center', justifyContent: 'center' },
});