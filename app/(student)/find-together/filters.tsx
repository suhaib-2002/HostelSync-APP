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
  HOSTEL_TYPE_OPTIONS,
  MIN_SCORE_OPTIONS,
  ROOM_TYPE_OPTIONS,
  SLEEP_OPTIONS,
  SMOKING_OPTIONS,
  STUDY_STYLE_OPTIONS,
} from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { resetMatchFilters, resetRoomFilters, setMatchFilters, setRoomFilters } from '@/store/slices/filtersSlice';
import { useTheme } from '@/hooks/use-theme';
import type { MatchFilters, RoomFilters } from '@/types';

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

function EnumChips<T extends string>(props: {
  label: string;
  options: ChipGroupOption<T>[];
  value: T | undefined;
  onChange: (value: T | undefined) => void;
}) {
  return (
    <View style={styles.field}>
      <AppText variant="label" style={styles.label}>
        {props.label}
      </AppText>
      <View style={styles.wrap}>
        <Chip label="Any" selected={!props.value} onPress={() => props.onChange(undefined)} />
        {props.options.map((option) => (
          <Chip
            key={option.value}
            label={option.label}
            selected={props.value === option.value}
            onPress={() => props.onChange(option.value)}
          />
        ))}
      </View>
    </View>
  );
}

export default function CombinedFilters() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const currentRoom = useAppSelector((s) => s.filters.room);
  const currentMatch = useAppSelector((s) => s.filters.match);

  const [room, setRoom] = useState<RoomFilters>({ ...currentRoom });
  const [match, setMatch] = useState<MatchFilters>({ ...currentMatch });

  const patchRoom = (partial: Partial<RoomFilters>) => setRoom((prev) => ({ ...prev, ...partial }));
  const patchMatch = (partial: Partial<MatchFilters>) => setMatch((prev) => ({ ...prev, ...partial }));

  const apply = () => {
    dispatch(setRoomFilters(room));
    dispatch(setMatchFilters(match));
    router.back();
  };

  const reset = () => {
    dispatch(resetRoomFilters());
    dispatch(resetMatchFilters());
    setRoom({ hostelTypes: [], roomTypes: [], facilities: [], verifiedOnly: false });
    setMatch({ minScore: 60, verifiedOnly: false });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Combined filters"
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
        <FilterSection title="Room">
          <Input
            label="City"
            placeholder="e.g. Lahore"
            value={room.city ?? ''}
            onChangeText={(v) => patchRoom({ city: v || undefined })}
          />
          <Input
            label="Max rent per bed"
            placeholder="e.g. 20000"
            keyboardType="number-pad"
            value={room.rentMax ? String(room.rentMax) : ''}
            onChangeText={(v) => patchRoom({ rentMax: v ? Number(v) : undefined })}
          />
          <MultiChips
            label="Hostel type"
            options={HOSTEL_TYPE_OPTIONS}
            selected={room.hostelTypes}
            onToggle={(v) => patchRoom({ hostelTypes: toggleIn(room.hostelTypes, v) })}
          />
          <MultiChips
            label="Room type"
            options={ROOM_TYPE_OPTIONS}
            selected={room.roomTypes}
            onToggle={(v) => patchRoom({ roomTypes: toggleIn(room.roomTypes, v) })}
          />
          <MultiChips
            label="Facilities"
            options={FACILITY_OPTIONS}
            selected={room.facilities}
            onToggle={(v) => patchRoom({ facilities: toggleIn(room.facilities, v) })}
          />
          <ToggleRow
            label="Verified listings only"
            value={room.verifiedOnly}
            onChange={(v) => patchRoom({ verifiedOnly: v })}
          />
        </FilterSection>

        <FilterSection title="Roommate" collapsible>
          <View style={styles.field}>
            <AppText variant="label" style={styles.label}>
              Minimum score
            </AppText>
            <View style={styles.wrap}>
              {MIN_SCORE_OPTIONS.map((score) => (
                <Chip
                  key={score}
                  label={`${score}%`}
                  selected={match.minScore === score}
                  onPress={() => patchMatch({ minScore: score })}
                />
              ))}
            </View>
          </View>
          <ToggleRow
            label="Verified users only"
            value={match.verifiedOnly}
            onChange={(v) => patchMatch({ verifiedOnly: v })}
          />
          <EnumChips label="Sleep" options={SLEEP_OPTIONS} value={match.sleep} onChange={(v) => patchMatch({ sleep: v })} />
          <EnumChips label="Study habits" options={STUDY_STYLE_OPTIONS} value={match.studyStyle} onChange={(v) => patchMatch({ studyStyle: v })} />
          <EnumChips label="Smoking" options={SMOKING_OPTIONS} value={match.smoking} onChange={(v) => patchMatch({ smoking: v })} />
        </FilterSection>

        <Button title="Show results" size="lg" fullWidth onPress={apply} />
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