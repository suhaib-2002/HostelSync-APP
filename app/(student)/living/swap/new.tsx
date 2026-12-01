import { useState } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Button, Input, useToast } from '@/components/ui';
import { useAppDispatch } from '@/store/hooks';
import { createSwap } from '@/store/slices/livingSlice';

export default function NewSwap() {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const [reason, setReason] = useState('');
  const [area, setArea] = useState('');
  const [saving, setSaving] = useState(false);

  const submit = async () => {
    if (!reason.trim()) {
      toast.showToast('Add a reason', 'error');
      return;
    }
    setSaving(true);
    try {
      await dispatch(
        createSwap({ reason: reason.trim(), preferredArea: area.trim() || undefined }),
      ).unwrap();
      toast.showToast('Swap request posted', 'success');
      router.back();
    } catch {
      toast.showToast('Could not post swap', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title="Post swap request"
      onBack={() => router.back()}
      footer={<Button title="Post request" size="lg" fullWidth loading={saving} onPress={submit} />}
    >
      <Input
        label="Reason"
        placeholder="Why do you want to swap?"
        value={reason}
        onChangeText={setReason}
        multiline
      />
      <Input
        label="Preferred area (optional)"
        placeholder="e.g. Gulberg"
        value={area}
        onChangeText={setArea}
      />
    </FormScreen>
  );
}