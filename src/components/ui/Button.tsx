import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  Pressable,
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
  type PressableProps,
  type ViewStyle as RNViewStyle,
} from 'react-native';
import { AppText, type TextVariant } from './AppText';
import { useTheme } from '@/hooks/use-theme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'accent';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  style?: StyleProp<ViewStyle>;
  onPress?: PressableProps['onPress'];
}

const heightMap: Record<ButtonSize, number> = { sm: 44, md: 50, lg: 54 };
const textSizeMap: Record<ButtonSize, TextVariant> = {
  sm: 'bodySm',
  md: 'bodySm',
  lg: 'body',
};

export function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  style,
  onPress,
  ...rest
}: ButtonProps) {
  const theme = useTheme();

  const isDisabled = disabled || loading;

  const palette = React.useMemo(() => {
    switch (variant) {
      case 'primary':
        return { bg: theme.colors.primary, fg: theme.colors.textOnPrimary, border: theme.colors.primary, pressed: theme.colors.primaryDark };
      case 'secondary':
        return { bg: theme.colors.surfaceAlt, fg: theme.colors.text, border: theme.colors.border, pressed: theme.colors.surfaceSunken };
      case 'outline':
        return { bg: theme.colors.surface, fg: theme.colors.text, border: theme.colors.borderStrong, pressed: theme.colors.primarySoft };
      case 'ghost':
        return { bg: theme.colors.transparent, fg: theme.colors.text, border: theme.colors.transparent, pressed: theme.colors.surfaceAlt };
      case 'danger':
        return { bg: theme.colors.danger, fg: theme.colors.textOnPrimary, border: theme.colors.danger, pressed: theme.colors.dangerDark };
      case 'accent':
        return { bg: theme.colors.accent, fg: theme.colors.primary, border: theme.colors.accent, pressed: theme.colors.accentDark };
      default:
        return { bg: theme.colors.primary, fg: theme.colors.textOnPrimary, border: theme.colors.primary, pressed: theme.colors.primaryDark };
    }
  }, [variant, theme]);

  const handlePress = useCallback(
    (e: Parameters<NonNullable<PressableProps['onPress']>>[0]) => {
      if (!isDisabled) onPress?.(e);
    },
    [isDisabled, onPress],
  );

  const textCfg = textSizeMap[size];
  const contentColor = isDisabled ? theme.colors.textMuted : palette.fg;

  const iconEl = icon ? (
    <View style={styles.icon}>{icon}</View>
  ) : null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      onPress={handlePress}
      style={(state): StyleProp<RNViewStyle> => [
        styles.base,
        {
          height: heightMap[size],
          borderRadius: 17,
          paddingHorizontal: size === 'sm' ? theme.spacing.md : theme.spacing.xl,
          backgroundColor: isDisabled ? theme.colors.surfaceSunken : palette.bg,
          borderWidth: variant === 'outline' || variant === 'secondary' ? 1 : 0,
          borderColor: isDisabled ? theme.colors.border : palette.border,
          alignSelf: fullWidth ? 'stretch' : 'auto',
          opacity: state.pressed && !isDisabled ? 0.9 : 1,
        },
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={contentColor} />
      ) : (
        <View style={styles.contentRow}>
          {iconPosition === 'left' ? iconEl : null}
          <AppText
            variant={textCfg}
            color="inverse"
            weight="heavy"
            style={{
              color: contentColor,
              ...(iconPosition === 'right' ? styles.textRight : styles.textLeft),
            }}
            numberOfLines={1}
          >
            {title}
          </AppText>
          {iconPosition === 'right' ? iconEl : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textLeft: {},
  textRight: {},
});