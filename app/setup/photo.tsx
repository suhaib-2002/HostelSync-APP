import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Avatar, Button, AppText, StepProgress } from '@/components/ui';
import { pickImage } from '@/utils/pickImage';
import { profileApi } from '@/services';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateDraft } from '@/store/slices/setupSlice';
import { setSession } from '@/store/slices/authSlice';

export default function Photo() {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.setup.draft);
  const [uri, setUri] = useState<string | null>(draft.photoUrl ?? null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onPick = async () => {
    const picked = await pickImage();
    if (picked) setUri(picked);
  };

  const finish = async () => {
    setSaving(true);
    setError(null);
    try {
      const payload = { ...draft, photoUrl: uri ?? draft.photoUrl };
      dispatch(updateDraft(payload));
      await profileApi.updateStudentProfile('s1', payload);
      dispatch(setSession({ profileComplete: true }));
      router.replace('/matches');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title="Profile photo"
      subtitle="Add a clear photo so roommates recognise you"
      onBack={() => router.back()}
      footer={
        <Button title="Finish" size="lg" fullWidth loading={saving} onPress={finish} />
      }
    >
      <StepProgress current={4} total={4} />

      <View style={styles.avatarWrap}>
        <Avatar uri={uri ? { uri } : undefined} name={draft.fullName} sizePreset="lg" />
      </View>

      <Button title={uri ? 'Change photo' : 'Add photo'} variant="outline" onPress={onPick} />

      {error ? (
        <AppText variant="bodySm" color="danger">
          {error}
        </AppText>
      ) : null}

      <AppText variant="caption" color="muted" align="center">
        You can add or change this later.
      </AppText>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  avatarWrap: {
    alignItems: 'center',
    paddingVertical: 8,
  },
});