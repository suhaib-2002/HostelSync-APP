import React, { forwardRef } from 'react';
import {
  Text as RNText,
  StyleSheet,
  type TextProps as RNTextProps,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import { useTheme, type Theme } from '@/hooks/use-theme';

export type TextVariant = 'h1' | 'h2' | 'h3' | 'body' | 'bodySm' | 'label' | 'caption';
export type TextColor = 'default' | 'muted' | 'inverse' | 'primary' | 'danger' | 'success' | 'warning';

interface AppTextProps extends RNTextProps {
  variant?: TextVariant;
  color?: TextColor;
  weight?: keyof Theme['typography']['weights'];
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  style?: StyleProp<TextStyle>;
}

const variantConfig: Record<
  TextVariant,
  { size: keyof Theme['typography']['sizes']; line: keyof Theme['typography']['lineHeights']; weight: keyof Theme['typography']['weights'] }
> = {
  h1: { size: '2xl', line: '2xl', weight: 'heavy' },
  h2: { size: 'xl', line: 'xl', weight: 'bold' },
  h3: { size: 'lg', line: 'lg', weight: 'semibold' },
  body: { size: 'base', line: 'base', weight: 'regular' },
  bodySm: { size: 'sm', line: 'sm', weight: 'regular' },
  label: { size: 'sm', line: 'sm', weight: 'semibold' },
  caption: { size: 'xs', line: 'xs', weight: 'regular' },
};

const colorMap = (t: Theme, color: TextColor): string => {
  switch (color) {
    case 'muted':
      return t.colors.textMuted;
    case 'inverse':
      return t.colors.textOnPrimary;
    case 'primary':
      return t.colors.primary;
    case 'danger':
      return t.colors.danger;
    case 'success':
      return t.colors.success;
    case 'warning':
      return t.colors.warning;
    default:
      return t.colors.text;
  }
};

/**
 * App-wide text primitive. Wraps RN Text with design-token driven variants so
 * typography stays consistent and no raw fontSize/fontWeight leaks into screens.
 */
type AppTextRef = React.ComponentRef<typeof RNText>;

export const AppText = forwardRef<AppTextRef, AppTextProps>(function AppText(
  { variant = 'body', color = 'default', weight, align, style, ...rest },
  ref,
) {
  const theme = useTheme();
  const cfg = variantConfig[variant];
  const fontSize = theme.typography.sizes[cfg.size];
  const lineHeight = theme.typography.lineHeights[cfg.line];
  const resolvedWeight = weight ?? cfg.weight;

  const composed: StyleProp<TextStyle> = [
    {
      fontSize,
      lineHeight,
      // Custom fonts carry their own weight, so pick a family instead of fontWeight.
      fontFamily:
        variant === 'h1' || variant === 'h2' || variant === 'h3'
          ? theme.fonts.heading
          : theme.fonts[resolvedWeight],
      color: colorMap(theme, color),
    },
    align ? { textAlign: align } : null,
    style,
  ];

  return <RNText ref={ref} style={composed} {...rest} />;
});

export const styles = StyleSheet.create({
  // Intentionally empty; AppText styles are computed from tokens.
});