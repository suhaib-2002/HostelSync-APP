import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Input, Card, useToast } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchRooms } from '@/store/slices/roomsSlice';
import { roomsApi } from '@/services';

export default function BedRequest() {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();
  const room = useAppSelector((s) => s.rooms.items.find((r) => r.id === id));

  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  const submit = async () => {
    if (!id) return;
    setSending(true);
    try {
      await roomsApi.requestBed(id, undefined, message.trim() || undefined);
      toast.showToast('Bed request sent', 'success');
      router.back();
    } catch (error) {
      toast.showToast(error instanceof Error ? error.message : 'Failed to send request', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <FormScreen
      title="Request a bed"
      onBack={() => router.back()}
      footer={
        <Button title="Send request" size="lg" fullWidth loading={sending} onPress={submit} />
      }
    >
      {room ? (
        <Card>
          <AppText variant="label">{room.title}</AppText>
          <AppText variant="caption" color="muted">
            {room.area}, {room.city} · {room.availableBeds} beds free
          </AppText>
        </Card>
      ) : null}

      <Input
        label="Message (optional)"
        placeholder="Introduce yourself to the owner"
        value={message}
        onChangeText={setMessage}
        multiline
      />

      <AppText variant="caption" color="muted">
        The owner reviews your request. Your details stay private until they accept.
      </AppText>
    </FormScreen>
  );
}