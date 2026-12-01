import React from 'react';
import {
  View,
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
  type ViewProps,
} from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export interface CardProps extends Omit<ViewProps, 'style'> {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  elevation?: 'none' | 'sm' | 'md' | 'lg';
  padded?: boolean;
  onPress?: () => void;
  borderColor?: string;
}

export function Card({
  children,
  style,
  elevation = 'md',
  padded = true,
  onPress,
  borderColor,
  ...rest
}: CardProps) {
  const theme = useTheme();

  const shadow = {
    none: theme.shadows.none,
    sm: theme.shadows.sm,
    md: theme.shadows.md,
    lg: theme.shadows.lg,
  }[elevation];
  const boxShadow = typeof shadow === 'string' ? shadow : shadow.boxShadow;

  const baseStyle: StyleProp<ViewStyle> = [
    styles.base,
    {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      borderWidth: borderColor ? 2 : 0,
      borderColor: borderColor ?? theme.colors.transparent,
      boxShadow,
      padding: padded ? theme.spacing.lg : 0,
    },
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={(state) => [baseStyle, state.pressed && styles.pressed]}
        {...(rest as object)}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View style={baseStyle} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {},
  pressed: { opacity: 0.92 },
});