import { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Input, Card, Avatar, useToast } from '@/components/ui';
import { ScoreBadge } from '@/components/matching';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMatches } from '@/store/slices/matchesSlice';
import { matchesApi } from '@/services';

export default function Connect() {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();
  const match = useAppSelector((s) => s.matches.items.find((m) => m.id === id));

  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    dispatch(fetchMatches());
  }, [dispatch]);

  const send = async () => {
    if (!id) return;
    setSending(true);
    try {
      await matchesApi.sendConnectRequest(id, message.trim() || undefined);
      toast.showToast('Connection request sent', 'success');
      router.back();
    } catch (error) {
      toast.showToast(error instanceof Error ? error.message : 'Failed to send request', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <FormScreen
      title="Connect"
      onBack={() => router.back()}
      footer={
        <Button title="Send request" size="lg" fullWidth loading={sending} onPress={send} />
      }
    >
      {match ? (
        <Card>
          <View style={styles.row}>
            <Avatar
              uri={match.student.avatarUrl ? { uri: match.student.avatarUrl } : undefined}
              name={match.student.fullName}
            />
            <View style={styles.identity}>
              <AppText variant="label">{match.student.fullName}</AppText>
              <AppText variant="caption" color="muted">
                {match.student.department}
              </AppText>
            </View>
            <ScoreBadge score={match.score} />
          </View>
        </Card>
      ) : null}

      <Input
        label="Message (optional)"
        placeholder="Say hi and introduce yourself"
        value={message}
        onChangeText={setMessage}
        multiline
      />

      <AppText variant="caption" color="muted">
        Phone number and photos unlock once you both accept the connection.
      </AppText>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  identity: { flex: 1, marginLeft: 12 },
});