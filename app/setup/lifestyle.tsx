import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import {
  Input,
  ChipGroup,
  ChipGroupOption,
  AppText,
  Button,
  StepProgress,
} from '@/components/ui';
import {
  CLEANLINESS_OPTIONS,
  CULTURAL_OPTIONS,
  DIET_OPTIONS,
  GUEST_PREFERENCE_OPTIONS,
  NOISE_OPTIONS,
  SMOKING_OPTIONS,
  STUDY_STYLE_OPTIONS,
} from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateDraft } from '@/store/slices/setupSlice';
import type { LifestylePreferences } from '@/types';

function LabeledChips<T extends string>(props: {
  label: string;
  options: ChipGroupOption<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.field}>
      <AppText variant="label" style={styles.label}>
        {props.label}
      </AppText>
      <ChipGroup options={props.options} value={props.value} onChange={props.onChange} />
    </View>
  );
}

export default function Lifestyle() {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.setup.draft);

  const [lifestyle, setLifestyle] = useState<LifestylePreferences>(
    draft.lifestyle ?? {
      bedtime: '22:30',
      wakeTime: '07:00',
      cleanliness: 'moderatelyTidy',
      noiseTolerance: 'medium',
      studyStyle: 'quiet',
      guests: 'occasional',
      smoking: 'nonSmoker',
      diet: 'noPreference',
      culturalPractice: 'noPreference',
    },
  );

  const patch = (partial: Partial<LifestylePreferences>) =>
    setLifestyle((prev) => ({ ...prev, ...partial }));

  const next = () => {
    dispatch(updateDraft({ lifestyle }));
    router.push('/setup/deal-breakers');
  };

  return (
    <FormScreen
      title="Lifestyle preferences"
      onBack={() => router.back()}
      footer={<Button title="Next" size="lg" fullWidth onPress={next} />}
    >
      <StepProgress current={2} total={4} />

      <Input
        label="Bedtime"
        placeholder="22:30"
        value={lifestyle.bedtime}
        onChangeText={(v) => patch({ bedtime: v })}
      />
      <Input
        label="Wake-up time"
        placeholder="07:00"
        value={lifestyle.wakeTime}
        onChangeText={(v) => patch({ wakeTime: v })}
      />

      <LabeledChips
        label="Cleanliness"
        options={CLEANLINESS_OPTIONS}
        value={lifestyle.cleanliness}
        onChange={(v) => patch({ cleanliness: v })}
      />
      <LabeledChips
        label="Noise tolerance"
        options={NOISE_OPTIONS}
        value={lifestyle.noiseTolerance}
        onChange={(v) => patch({ noiseTolerance: v })}
      />
      <LabeledChips
        label="Study style"
        options={STUDY_STYLE_OPTIONS}
        value={lifestyle.studyStyle}
        onChange={(v) => patch({ studyStyle: v })}
      />
      <LabeledChips
        label="Guests"
        options={GUEST_PREFERENCE_OPTIONS}
        value={lifestyle.guests}
        onChange={(v) => patch({ guests: v })}
      />
      <LabeledChips
        label="Smoking"
        options={SMOKING_OPTIONS}
        value={lifestyle.smoking}
        onChange={(v) => patch({ smoking: v })}
      />
      <LabeledChips
        label="Diet"
        options={DIET_OPTIONS}
        value={lifestyle.diet}
        onChange={(v) => patch({ diet: v })}
      />
      <LabeledChips
        label="Cultural / religious practices"
        options={CULTURAL_OPTIONS}
        value={lifestyle.culturalPractice}
        onChange={(v) => patch({ culturalPractice: v })}
      />

      <AppText variant="caption" color="muted">
        Smoking, diet and cultural practices are optional and stay private until you connect.
      </AppText>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  field: {
    marginTop: 8,
  },
  label: {
    marginBottom: 8,
  },
});