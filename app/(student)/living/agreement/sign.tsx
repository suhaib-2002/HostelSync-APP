import { useState } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card, useToast } from '@/components/ui';
import { useAppDispatch } from '@/store/hooks';
import { signAgreement } from '@/store/slices/livingSlice';

export default function AgreementSign() {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const [saving, setSaving] = useState(false);

  const sign = async () => {
    setSaving(true);
    try {
      await dispatch(signAgreement()).unwrap();
      toast.showToast('Agreement signed', 'success');
      router.replace('/living');
    } catch {
      toast.showToast('Could not sign agreement', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title="Sign together"
      onBack={() => router.back()}
      footer={
        <Button
          title="Sign agreement"
          size="lg"
          fullWidth
          loading={saving}
          onPress={sign}
        />
      }
    >
      <Card>
        <AppText variant="bodySm">
          By signing, you and your roommate agree to the terms. Both of you should sign before
          moving in.
        </AppText>
      </Card>
    </FormScreen>
  );
}