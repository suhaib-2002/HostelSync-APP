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
          backgroundColor: theme.colors.surface,
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: 17,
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
                backgroundColor: selected ? theme.colors.primary : theme.colors.transparent,
                borderRadius: 13,
                paddingVertical: theme.spacing.sm,
                paddingHorizontal: theme.spacing.md,
                opacity: state.pressed ? 0.85 : 1,
              },
            ]}
          >
            <AppText
              variant="label"
              weight={selected ? 'semibold' : 'medium'}
              color={selected ? 'inverse' : 'default'}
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