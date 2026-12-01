import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Input, Chip, useToast } from '@/components/ui';
import { safetyApi } from '@/services';

const REASONS = ['Spam or scam', 'Fake listing', 'Harassment', 'Inappropriate content', 'Other'];

export default function Report() {
  const toast = useToast();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const [reason, setReason] = useState(REASONS[0]);
  const [details, setDetails] = useState('');
  const [sending, setSending] = useState(false);

  const submit = async () => {
    if (!id) {
      toast.showToast('Nothing to report', 'error');
      return;
    }
    setSending(true);
    try {
      await safetyApi.reportUser(id, details.trim() ? `${reason}: ${details.trim()}` : reason);
      toast.showToast('Report submitted', 'success');
      router.back();
    } catch (error) {
      toast.showToast(error instanceof Error ? error.message : 'Failed to submit', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <FormScreen
      title="Report"
      onBack={() => router.back()}
      footer={
        <Button title="Submit report" size="lg" fullWidth loading={sending} onPress={submit} />
      }
    >
      <AppText variant="bodySm" color="muted">
        Tell us what happened. Reports are confidential.
      </AppText>

      <View style={styles.chips}>
        {REASONS.map((item) => (
          <Chip
            key={item}
            label={item}
            selected={reason === item}
            onPress={() => setReason(item)}
          />
        ))}
      </View>

      <Input
        label="Details (optional)"
        placeholder="Add any details"
        value={details}
        onChangeText={setDetails}
        multiline
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});