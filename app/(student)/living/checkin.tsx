import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Chip, Input, useToast } from '@/components/ui';

const MOODS = ['Great', 'Okay', 'Stressed', 'Need to talk'];

export default function CheckIn() {
  const toast = useToast();
  const [mood, setMood] = useState(MOODS[0]);
  const [note, setNote] = useState('');

  const submit = () => {
    toast.showToast('Check-in shared', 'success');
    router.back();
  };

  return (
    <FormScreen
      title="Roommate check-in"
      onBack={() => router.back()}
      footer={<Button title="Share check-in" size="lg" fullWidth onPress={submit} />}
    >
      <AppText variant="bodySm" color="muted">
        How is living together going?
      </AppText>
      <View style={styles.wrap}>
        {MOODS.map((item) => (
          <Chip key={item} label={item} selected={mood === item} onPress={() => setMood(item)} />
        ))}
      </View>
      <Input
        label="Note (optional)"
        placeholder="Anything you'd like to share?"
        value={note}
        onChangeText={setNote}
        multiline
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});