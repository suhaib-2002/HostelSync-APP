import { View, StyleSheet } from 'react-native';
import { Chip } from './Chip';

export interface ChipGroupOption<T extends string> {
  value: T;
  label: string;
}

export interface ChipGroupProps<T extends string> {
  options: ChipGroupOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Wrap of mutually-exclusive chips (single-select). */
export function ChipGroup<T extends string>({ options, value, onChange }: ChipGroupProps<T>) {
  return (
    <View style={styles.wrap}>
      {options.map((option) => (
        <Chip
          key={option.value}
          label={option.label}
          selected={option.value === value}
          onPress={() => onChange(option.value)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});