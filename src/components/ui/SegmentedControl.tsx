import { Pressable, View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface SegmentedOption<T extends string> {
  label: string;
  value: T;
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Pill-shaped segmented control for switching between two or more mutually
 * exclusive views (e.g. "Rooms only | Rooms + roommates", List/Map toggle).
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  containerStyle,
}: SegmentedControlProps<T>) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surfaceAlt,
          borderRadius: theme.radius.round,
          padding: theme.spacing.xs,
        },
        containerStyle,
      ]}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(opt.value)}
            style={(state) => [
              styles.segment,
              {
                backgroundColor: selected ? theme.colors.surface : theme.colors.transparent,
                borderRadius: theme.radius.round,
                paddingVertical: theme.spacing.sm,
                paddingHorizontal: theme.spacing.md,
                boxShadow: selected ? '0px 1px 2px 0px rgba(15, 23, 42, 0.10)' : 'none',
                opacity: state.pressed ? 0.85 : 1,
              },
            ]}
          >
            <AppText
              variant="label"
              weight={selected ? 'semibold' : 'medium'}
              color={selected ? 'primary' : 'muted'}
            >
              {opt.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 40,
  },
});