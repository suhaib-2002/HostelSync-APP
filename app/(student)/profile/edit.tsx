import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Input, Button, Skeleton, useToast } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMyProfile, updateMyProfile } from '@/store/slices/profileSlice';
import type { StudentProfile } from '@/types';

interface FormState {
  fullName: string;
  age: string;
  department: string;
  semester: string;
  city: string;
  hostelArea: string;
  monthlyBudget: string;
  bio: string;
}

function toForm(me: StudentProfile): FormState {
  return {
    fullName: me.fullName,
    age: me.age ? String(me.age) : '',
    department: me.department,
    semester: String(me.semester),
    city: me.city,
    hostelArea: me.hostelArea ?? '',
    monthlyBudget: String(me.monthlyBudget),
    bio: me.bio ?? '',
  };
}

function EditForm({ me }: { me: StudentProfile }) {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const [form, setForm] = useState<FormState>(() => toForm(me));
  const [saving, setSaving] = useState(false);

  const set = (key: keyof FormState) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const save = async () => {
    setSaving(true);
    try {
      await dispatch(
        updateMyProfile({
          fullName: form.fullName.trim(),
          age: form.age ? Number(form.age) : undefined,
          department: form.department.trim(),
          semester: form.semester ? Number(form.semester) : 1,
          city: form.city.trim(),
          hostelArea: form.hostelArea.trim() || undefined,
          monthlyBudget: form.monthlyBudget ? Number(form.monthlyBudget) : 0,
          bio: form.bio.trim() || undefined,
        }),
      );
      toast.showToast('Profile updated', 'success');
      router.back();
    } catch (error) {
      toast.showToast(error instanceof Error ? error.message : 'Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title="Edit profile"
      onBack={() => router.back()}
      footer={
        <Button title="Save changes" size="lg" fullWidth loading={saving} onPress={save} />
      }
    >
      <Input label="Full name" value={form.fullName} onChangeText={set('fullName')} />
      <Input label="Age" keyboardType="number-pad" value={form.age} onChangeText={set('age')} />
      <Input label="Department" value={form.department} onChangeText={set('department')} />
      <Input label="Semester" keyboardType="number-pad" value={form.semester} onChangeText={set('semester')} />
      <Input label="City" value={form.city} onChangeText={set('city')} />
      <Input label="Hostel area" value={form.hostelArea} onChangeText={set('hostelArea')} />
      <Input
        label="Monthly budget"
        keyboardType="number-pad"
        value={form.monthlyBudget}
        onChangeText={set('monthlyBudget')}
      />
      <Input label="Bio" placeholder="A short intro" value={form.bio} onChangeText={set('bio')} multiline />
    </FormScreen>
  );
}

export default function EditProfile() {
  const dispatch = useAppDispatch();
  const me = useAppSelector((s) => s.profile.me);

  useEffect(() => {
    if (!me) dispatch(fetchMyProfile());
  }, [dispatch, me]);

  if (!me) {
    return (
      <FormScreen title="Edit profile" onBack={() => router.back()}>
        <Skeleton width="100%" height={52} />
        <Skeleton width="100%" height={52} />
        <Skeleton width="100%" height={52} />
      </FormScreen>
    );
  }

  return <EditForm key={me.id} me={me} />;
}