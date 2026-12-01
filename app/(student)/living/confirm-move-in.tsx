import { useState } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card, useToast } from '@/components/ui';
import { livingApi } from '@/services';

export default function ConfirmMoveIn() {
  const toast = useToast();
  const [saving, setSaving] = useState(false);

  const confirm = async () => {
    setSaving(true);
    try {
      await livingApi.confirmMoveIn();
      toast.showToast('Move-in confirmed', 'success');
      router.replace('/living');
    } catch {
      toast.showToast('Could not confirm move-in', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title="Confirm move-in"
      onBack={() => router.back()}
      footer={
        <Button
          title="Confirm we live together"
          size="lg"
          fullWidth
          loading={saving}
          onPress={confirm}
        />
      }
    >
      <Card>
        <AppText variant="bodySm">
          Confirm that you and your roommate have moved in together. This unlocks the Living
          features (agreement, chores, bills).
        </AppText>
      </Card>
    </FormScreen>
  );
}