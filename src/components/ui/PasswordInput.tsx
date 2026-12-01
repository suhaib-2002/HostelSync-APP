import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Input, type InputProps } from './Input';
import { useTheme } from '@/hooks/use-theme';

export type PasswordInputProps = Omit<InputProps, 'rightIcon' | 'secureTextEntry'>;

export function PasswordInput({ ...rest }: PasswordInputProps) {
  const theme = useTheme();
  const [hidden, setHidden] = useState(true);

  return (
    <Input
      secureTextEntry={hidden}
      rightIcon={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
          hitSlop={8}
          onPress={() => setHidden((v) => !v)}
          style={styles.eyeBtn}
        >
          <Ionicons
            name={hidden ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color={theme.colors.textMuted}
          />
        </Pressable>
      }
      autoCapitalize="none"
      autoCorrect={false}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  eyeBtn: { padding: 4 },
});