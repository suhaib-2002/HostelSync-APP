import { useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScreenHeader,
  AppText,
  Input,
  Chip,
  ToggleRow,
  FilterSection,
  Button,
  type ChipGroupOption,
} from '@/components/ui';
import {
  FACILITY_OPTIONS,
  GUEST_POLICY_OPTIONS,
  HOSTEL_TYPE_OPTIONS,
  ROOM_TYPE_OPTIONS,
} from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setRoomFilters, resetRoomFilters } from '@/store/slices/filtersSlice';
import { useTheme } from '@/hooks/use-theme';
import type { RoomFilters } from '@/types';

const DISTANCES = [1, 2, 5, 10];
const BEDS = [1, 2, 3];

function toggleIn<T extends string>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function MultiChips<T extends string>(props: {
  label: string;
  options: ChipGroupOption<T>[];
  selected: T[];
  onToggle: (value: T) => void;
}) {
  return (
    <View style={styles.field}>
      <AppText variant="label" style={styles.label}>
        {props.label}
      </AppText>
      <View style={styles.wrap}>
        {props.options.map((option) => (
          <Chip
            key={option.value}
            label={option.label}
            selected={props.selected.includes(option.value)}
            onPress={() => props.onToggle(option.value)}
          />
        ))}
      </View>
    </View>
  );
}

export default function RoomFiltersScreen() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const current = useAppSelector((s) => s.filters.room);
  const [filters, setFilters] = useState<RoomFilters>({ ...current });

  const patch = (partial: Partial<RoomFilters>) =>
    setFilters((prev) => ({ ...prev, ...partial }));

  const apply = () => {
    dispatch(setRoomFilters(filters));
    router.back();
  };

  const reset = () => {
    dispatch(resetRoomFilters());
    setFilters({ hostelTypes: [], roomTypes: [], facilities: [], verifiedOnly: false });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Room filters"
        onBack={() => router.back()}
        right={
          <Pressable hitSlop={8} onPress={reset}>
            <AppText variant="label" color="primary">
              Reset
            </AppText>
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={styles.content}>
        <FilterSection title="Location">
          <Input
            label="City"
            placeholder="e.g. Lahore"
            value={filters.city ?? ''}
            onChangeText={(v) => patch({ city: v || undefined })}
          />
          <Input
            label="Area"
            placeholder="e.g. Gulberg"
            value={filters.area ?? ''}
            onChangeText={(v) => patch({ area: v || undefined })}
          />
          <View style={styles.field}>
            <AppText variant="label" style={styles.label}>
              Distance from university
            </AppText>
            <View style={styles.wrap}>
              <Chip
                label="Any"
                selected={!filters.distanceKm}
                onPress={() => patch({ distanceKm: undefined })}
              />
              {DISTANCES.map((d) => (
                <Chip
                  key={d}
                  label={`${d} km`}
                  selected={filters.distanceKm === d}
                  onPress={() => patch({ distanceKm: d })}
                />
              ))}
            </View>
          </View>
        </FilterSection>

        <FilterSection title="Rent per bed" collapsible>
          <Input
            label="Min rent"
            placeholder="e.g. 8000"
            keyboardType="number-pad"
            value={filters.rentMin ? String(filters.rentMin) : ''}
            onChangeText={(v) => patch({ rentMin: v ? Number(v) : undefined })}
          />
          <Input
            label="Max rent"
            placeholder="e.g. 20000"
            keyboardType="number-pad"
            value={filters.rentMax ? String(filters.rentMax) : ''}
            onChangeText={(v) => patch({ rentMax: v ? Number(v) : undefined })}
          />
        </FilterSection>

        <FilterSection title="Type" collapsible>
          <MultiChips
            label="Hostel type"
            options={HOSTEL_TYPE_OPTIONS}
            selected={filters.hostelTypes}
            onToggle={(v) => patch({ hostelTypes: toggleIn(filters.hostelTypes, v) })}
          />
          <MultiChips
            label="Room type"
            options={ROOM_TYPE_OPTIONS}
            selected={filters.roomTypes}
            onToggle={(v) => patch({ roomTypes: toggleIn(filters.roomTypes, v) })}
          />
          <View style={styles.field}>
            <AppText variant="label" style={styles.label}>
              Available beds
            </AppText>
            <View style={styles.wrap}>
              <Chip
                label="Any"
                selected={!filters.minBeds}
                onPress={() => patch({ minBeds: undefined })}
              />
              {BEDS.map((b) => (
                <Chip
                  key={b}
                  label={`${b}+`}
                  selected={filters.minBeds === b}
                  onPress={() => patch({ minBeds: b })}
                />
              ))}
            </View>
          </View>
        </FilterSection>

        <FilterSection title="Facilities" collapsible>
          <MultiChips
            label="Must include"
            options={FACILITY_OPTIONS}
            selected={filters.facilities}
            onToggle={(v) => patch({ facilities: toggleIn(filters.facilities, v) })}
          />
        </FilterSection>

        <FilterSection title="House rules" collapsible>
          <Input
            label="Curfew by"
            placeholder="e.g. 22:30"
            value={filters.curfew ?? ''}
            onChangeText={(v) => patch({ curfew: v || undefined })}
          />
          <View style={styles.field}>
            <AppText variant="label" style={styles.label}>
              Guests
            </AppText>
            <View style={styles.wrap}>
              <Chip
                label="Any"
                selected={!filters.guests}
                onPress={() => patch({ guests: undefined })}
              />
              {GUEST_POLICY_OPTIONS.map((option) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  selected={filters.guests === option.value}
                  onPress={() => patch({ guests: option.value })}
                />
              ))}
            </View>
          </View>
          <ToggleRow
            label="Verified listings only"
            value={filters.verifiedOnly}
            onChange={(v) => patch({ verifiedOnly: v })}
          />
        </FilterSection>

        <Button title="Show rooms" size="lg" fullWidth onPress={apply} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  field: { marginBottom: 12 },
  label: { marginBottom: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});