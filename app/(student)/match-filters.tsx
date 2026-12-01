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
  CLEANLINESS_OPTIONS,
  CULTURAL_OPTIONS,
  DIET_OPTIONS,
  GUEST_PREFERENCE_OPTIONS,
  MIN_SCORE_OPTIONS,
  NOISE_OPTIONS,
  SLEEP_OPTIONS,
  SMOKING_OPTIONS,
  STUDY_STYLE_OPTIONS,
} from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setMatchFilters, resetMatchFilters } from '@/store/slices/filtersSlice';
import { useTheme } from '@/hooks/use-theme';
import type { MatchFilters } from '@/types';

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

export default function MatchFiltersScreen() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const current = useAppSelector((s) => s.filters.match);
  const [filters, setFilters] = useState<MatchFilters>({ ...current });

  const patch = (partial: Partial<MatchFilters>) =>
    setFilters((prev) => ({ ...prev, ...partial }));

  const apply = () => {
    dispatch(setMatchFilters(filters));
    router.back();
  };

  const reset = () => {
    dispatch(resetMatchFilters());
    setFilters({ minScore: 60, verifiedOnly: false });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Match filters"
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
        <FilterSection title="Basics">
          <Input
            label="Department"
            placeholder="e.g. Computer Science"
            value={filters.department ?? ''}
            onChangeText={(v) => patch({ department: v || undefined })}
          />
          <Input
            label="Semester"
            placeholder="e.g. 4"
            keyboardType="number-pad"
            value={filters.semester ? String(filters.semester) : ''}
            onChangeText={(v) => patch({ semester: v ? Number(v) : undefined })}
          />
          <Input
            label="Hostel area"
            placeholder="e.g. Gulberg"
            value={filters.area ?? ''}
            onChangeText={(v) => patch({ area: v || undefined })}
          />
          <ToggleRow
            label="Similar exam dates"
            description="Match with people on the same exam schedule"
            value={Boolean(filters.sameExamDates)}
            onChange={(v) => patch({ sameExamDates: v })}
          />
        </FilterSection>

        <FilterSection title="Lifestyle" collapsible>
          <EnumChips label="Sleep" options={SLEEP_OPTIONS} value={filters.sleep} onChange={(v) => patch({ sleep: v })} />
          <EnumChips label="Cleanliness" options={CLEANLINESS_OPTIONS} value={filters.cleanliness} onChange={(v) => patch({ cleanliness: v })} />
          <EnumChips label="Study habits" options={STUDY_STYLE_OPTIONS} value={filters.studyStyle} onChange={(v) => patch({ studyStyle: v })} />
          <EnumChips label="Noise tolerance" options={NOISE_OPTIONS} value={filters.noiseTolerance} onChange={(v) => patch({ noiseTolerance: v })} />
          <EnumChips label="Guests" options={GUEST_PREFERENCE_OPTIONS} value={filters.guestPreference} onChange={(v) => patch({ guestPreference: v })} />
          <EnumChips label="Smoking" options={SMOKING_OPTIONS} value={filters.smoking} onChange={(v) => patch({ smoking: v })} />
          <EnumChips label="Diet" options={DIET_OPTIONS} value={filters.diet} onChange={(v) => patch({ diet: v })} />
          <EnumChips label="Cultural practices" options={CULTURAL_OPTIONS} value={filters.culturalPractice} onChange={(v) => patch({ culturalPractice: v })} />
        </FilterSection>

        <FilterSection title="Match quality" collapsible>
          <ToggleRow
            label="Deal-breakers must match"
            description="Only show people who meet your must-haves"
            value={Boolean(filters.mustMatchOnly)}
            onChange={(v) => patch({ mustMatchOnly: v })}
          />
          <View style={styles.field}>
            <AppText variant="label" style={styles.label}>
              Minimum score
            </AppText>
            <View style={styles.wrap}>
              {MIN_SCORE_OPTIONS.map((score) => (
                <Chip
                  key={score}
                  label={`${score}%`}
                  selected={filters.minScore === score}
                  onPress={() => patch({ minScore: score })}
                />
              ))}
            </View>
          </View>
          <ToggleRow
            label="Verified users only"
            value={filters.verifiedOnly}
            onChange={(v) => patch({ verifiedOnly: v })}
          />
          <ToggleRow
            label="Same gender only"
            value={Boolean(filters.sameGenderOnly)}
            onChange={(v) => patch({ sameGenderOnly: v })}
          />
        </FilterSection>

        <FilterSection title="Budget" collapsible>
          <Input
            label="Min budget"
            placeholder="e.g. 10000"
            keyboardType="number-pad"
            value={filters.budgetMin ? String(filters.budgetMin) : ''}
            onChangeText={(v) => patch({ budgetMin: v ? Number(v) : undefined })}
          />
          <Input
            label="Max budget"
            placeholder="e.g. 20000"
            keyboardType="number-pad"
            value={filters.budgetMax ? String(filters.budgetMax) : ''}
            onChangeText={(v) => patch({ budgetMax: v ? Number(v) : undefined })}
          />
        </FilterSection>

        <Button title="Show matches" size="lg" fullWidth onPress={apply} />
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