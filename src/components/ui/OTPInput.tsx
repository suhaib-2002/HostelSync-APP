import React, { useCallback, useRef } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  onComplete?: (value: string) => void;
  autoFocus?: boolean;
  error?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * One-time-code input rendered as N single-character boxes. Handles typing,
 * backspace-to-previous and multi-digit paste. Designed for the 6-digit code.
 */
export function OTPInput({
  value,
  onChange,
  length = 6,
  onComplete,
  autoFocus = false,
  error = false,
  containerStyle,
}: OTPInputProps) {
  const theme = useTheme();
  const refs = useRef<(React.ComponentRef<typeof TextInput> | null)[]>([]);

  const emit = useCallback(
    (next: string[]) => {
      const joined = next.join('').slice(0, length);
      onChange(joined);
      if (joined.length === length) onComplete?.(joined);
    },
    [length, onChange, onComplete],
  );

  const handleChange = (index: number, rawText: string) => {
    const digits = rawText.replace(/\D/g, '');
    const current = value.padEnd(length, ' ').split('');

    if (!digits) {
      // Erased
      current[index] = '';
      emit(current.map((c) => (c === ' ' ? '' : c)));
      return;
    }

    if (digits.length > 1) {
      // Paste of multiple digits starting at this box
      const chars = value.split('');
      digits.split('').forEach((d, i) => {
        if (index + i < length) chars[index + i] = d;
      });
      emit(chars);
      refs.current[Math.min(index + digits.length, length - 1)]?.focus();
      return;
    }

    const chars = value.split('');
    chars[index] = digits;
    emit(chars);
    if (index < length - 1) refs.current[index + 1]?.focus();
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !value[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  const borderColor = error ? theme.colors.danger : theme.colors.border;
  const activeBorder = error ? theme.colors.danger : theme.colors.primary;

  return (
    <View style={[styles.row, containerStyle]}>
      {Array.from({ length }).map((_, index) => {
        const char = value[index] ?? '';
        return (
          <TextInput
            key={index}
            ref={(el) => {
              refs.current[index] = el;
            }}
            value={char}
            onChangeText={(t) => handleChange(index, t)}
            onKeyPress={(e) => handleKeyPress(index, e.nativeEvent.key)}
            keyboardType="number-pad"
            maxLength={1}
            autoFocus={autoFocus && index === 0}
            selectTextOnFocus
            style={[
              styles.box,
              {
                borderColor: char ? activeBorder : borderColor,
                backgroundColor: char ? theme.colors.primarySoft : theme.colors.surface,
                color: theme.colors.text,
                borderRadius: theme.radius.md,
                width: 48,
                height: 56,
                fontSize: theme.typography.sizes.xl,
              },
            ]}
            accessibilityLabel={`Code digit ${index + 1}`}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    borderWidth: 2,
    textAlign: 'center',
    fontWeight: '600',
  },
});