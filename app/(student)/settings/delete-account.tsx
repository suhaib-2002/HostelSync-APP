import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card } from '@/components/ui';
import { useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';

export default function DeleteAccount() {
  const dispatch = useAppDispatch();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const remove = async () => {
    setDeleting(true);
    try {
      // TODO: call authApi.deleteAccount() when the backend supports it.
      await dispatch(logout());
      router.replace('/welcome');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <FormScreen title="Delete account" onBack={() => router.back()}>
      <Card style={styles.card}>
        <AppText weight="bold" color="danger">
          This cannot be undone.
        </AppText>
        <AppText variant="bodySm" color="muted" style={styles.mt}>
          Your profile, matches, chats and listings will be permanently deleted.
        </AppText>
      </Card>

      {confirming ? (
        <>
          <AppText variant="bodySm">Are you sure?</AppText>
          <Button
            title="Yes, delete my account"
            variant="danger"
            fullWidth
            loading={deleting}
            onPress={remove}
          />
          <Button title="Cancel" variant="ghost" fullWidth onPress={() => setConfirming(false)} />
        </>
      ) : (
        <Button
          title="Delete my account"
          variant="danger"
          fullWidth
          onPress={() => setConfirming(true)}
        />
      )}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1 },
  mt: { marginTop: 8 },
});