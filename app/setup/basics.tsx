import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Input, ChipGroup, AppText, Button, StepProgress } from '@/components/ui';
import { GENDER_OPTIONS } from '@/constants/options';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateDraft } from '@/store/slices/setupSlice';
import type { Gender } from '@/types';
import { setViewerGender } from '@/services/viewer';

export default function Basics() {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.setup.draft);

  const [fullName, setFullName] = useState(draft.fullName ?? '');
  const [age, setAge] = useState(draft.age ? String(draft.age) : '');
  const [gender, setGender] = useState<Gender>(draft.gender ?? 'female');
  const [department, setDepartment] = useState(draft.department ?? '');
  const [semester, setSemester] = useState(draft.semester ? String(draft.semester) : '');
  const [city, setCity] = useState(draft.city ?? '');
  const [hostelArea, setHostelArea] = useState(draft.hostelArea ?? '');
  const [budget, setBudget] = useState(draft.monthlyBudget ? String(draft.monthlyBudget) : '');
  const [examDates, setExamDates] = useState(draft.examDates?.join(', ') ?? '');
  const [error, setError] = useState<string | null>(null);

  const next = () => {
    if (!fullName.trim() || !department.trim() || !city.trim()) {
      setError('Please fill in your name, department and city.');
      return;
    }
    setError(null);
    dispatch(
      updateDraft({
        fullName: fullName.trim(),
        age: age ? Number(age) : undefined,
        gender,
        department: department.trim(),
        semester: semester ? Number(semester) : 1,
        city: city.trim(),
        hostelArea: hostelArea.trim() || undefined,
        monthlyBudget: budget ? Number(budget) : 0,
        examDates: examDates
          ? examDates
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : undefined,
      }),
    );
    router.push('/setup/lifestyle');
  };

  return (
    <FormScreen
      title="Profile basics"
      onBack={() => router.back()}
      footer={<Button title="Next" size="lg" fullWidth onPress={next} />}
    >
      <StepProgress current={1} total={4} />

      <Input label="Full name" placeholder="e.g. Ayesha Khan" value={fullName} onChangeText={setFullName} />
      <Input label="Age" placeholder="e.g. 21" keyboardType="number-pad" value={age} onChangeText={setAge} />

      <View style={styles.field}>
        <AppText variant="label" style={styles.label}>
          Gender
        </AppText>
        <ChipGroup options={GENDER_OPTIONS} value={gender} onChange={(value: Gender) => {
            setGender(value);
            setViewerGender(value);
          }} />
      </View>

      <Input label="Department" placeholder="e.g. Computer Science" value={department} onChangeText={setDepartment} />
      <Input label="Semester" placeholder="e.g. 4" keyboardType="number-pad" value={semester} onChangeText={setSemester} />
      <Input label="City" placeholder="e.g. Lahore" value={city} onChangeText={setCity} />
      <Input label="Hostel area" placeholder="e.g. Gulberg" value={hostelArea} onChangeText={setHostelArea} />
      <Input
        label="Monthly budget"
        placeholder="e.g. 15000"
        keyboardType="number-pad"
        value={budget}
        onChangeText={setBudget}
        hint="Optional — helps us filter rooms"
      />
      <Input
        label="Next exam dates"
        placeholder="e.g. 2026-12-05, 2026-12-12"
        value={examDates}
        onChangeText={setExamDates}
        hint="Optional — comma separated"
      />

      {error ? (
        <AppText variant="bodySm" color="danger">
          {error}
        </AppText>
      ) : null}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 4,
  },
  label: {
    marginBottom: 8,
  },
});