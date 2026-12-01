import { Pressable, View, StyleSheet, Switch } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface ToggleRowProps {
  label: string;
  description?: string;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}

export function ToggleRow({ label, description, value, onChange, disabled }: ToggleRowProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      onPress={() => !disabled && onChange(!value)}
      style={(state) => [
        styles.row,
        {
          paddingVertical: theme.spacing.md,
          opacity: disabled ? 0.5 : state.pressed ? 0.7 : 1,
        },
      ]}
    >
      <View style={styles.textCol}>
        <AppText variant="body" weight="medium">
          {label}
        </AppText>
        {description ? (
          <AppText variant="caption" color="muted" style={styles.desc}>
            {description}
          </AppText>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        disabled={disabled}
        trackColor={{
          false: theme.colors.surfaceSunken,
          true: theme.colors.primary,
        }}
        thumbColor={theme.colors.surface}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textCol: { flex: 1, paddingRight: 16 },
  desc: { marginTop: 2 },
});