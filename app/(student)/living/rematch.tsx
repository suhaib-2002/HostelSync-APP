import { useState } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Input } from '@/components/ui';

export default function Rematch() {
  const [reason, setReason] = useState('');

  return (
    <FormScreen
      title="Request rematch"
      onBack={() => router.back()}
      footer={
        <Button
          title="Find a new match"
          size="lg"
          fullWidth
          onPress={() => router.replace('/living/rematch-results')}
        />
      }
    >
      <AppText variant="bodySm" color="muted">
        Tell us why you would like a different roommate.
      </AppText>
      <Input
        label="Reason"
        placeholder="e.g. different schedules"
        value={reason}
        onChangeText={setReason}
        multiline
      />
    </FormScreen>
  );
}