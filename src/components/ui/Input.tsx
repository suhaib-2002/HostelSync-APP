import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
  type TextInputProps,
  type TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';
import { useTheme } from '@/hooks/use-theme';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  required?: boolean;
}

export function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  required,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? theme.colors.danger
    : focused
      ? theme.colors.primary
      : theme.colors.border;

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <View style={styles.labelRow}>
          <AppText variant="label" color="default">
            {label}
          </AppText>
          {required ? (
            <AppText variant="label" color="danger">
              {' *'}
            </AppText>
          ) : null}
        </View>
      ) : null}

      <View
        style={[
          styles.inputWrap,
          {
            borderColor,
            backgroundColor: error ? theme.colors.dangerSoft : theme.colors.surface,
            minHeight: 52,
            borderRadius: 15,
            paddingHorizontal: theme.spacing.md,
          },
        ]}
      >
        {leftIcon ? <View style={styles.leadingIcon}>{leftIcon}</View> : null}
        <TextInput
          style={[
            styles.input,
            {
              color: theme.colors.text,
              fontSize: theme.typography.sizes.base,
              fontFamily: theme.fonts.regular,
              flex: 1,
              height: '100%',
            },
            inputStyle,
          ]}
          placeholderTextColor={theme.colors.textMuted}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />
        {rightIcon ? <View style={styles.trailingIcon}>{rightIcon}</View> : null}
      </View>

      {error ? (
        <AppText variant="caption" color="danger" style={styles.helper}>
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" color="muted" style={styles.helper}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

export const styles = StyleSheet.create({
  container: { width: '100%' },
  labelRow: { flexDirection: 'row', marginBottom: 6 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingVertical: 0,
  },
  leadingIcon: { marginRight: 8, alignItems: 'center', justifyContent: 'center' },
  trailingIcon: { marginLeft: 8, alignItems: 'center', justifyContent: 'center' },
  input: {
    paddingVertical: 12,
  },
  helper: { marginTop: 6, marginLeft: 2 },
});

export { Ionicons };