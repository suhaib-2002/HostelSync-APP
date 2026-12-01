import { useEffect } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card, StatusTimeline, type TimelineStep } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSession } from '@/store/slices/authSlice';
import { authApi, USE_MOCK } from '@/services';

export default function OwnerVerification() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((s) => s.auth.verification);

  // With a real backend, ask the server whether an administrator has decided.
  useEffect(() => {
    if (USE_MOCK) return;
    authApi
      .getSession()
      .then((info) => dispatch(setSession({ verification: info.verification })))
      .catch(() => undefined);
  }, [dispatch]);

  const steps: TimelineStep[] = [
    {
      key: 'submitted',
      label: 'Submitted',
      description: 'Documents uploaded',
      status: status === 'not_submitted' ? 'pending' : 'done',
    },
    {
      key: 'review',
      label: 'Admin review',
      description: 'Only an administrator can approve you',
      status: status === 'pending' ? 'current' : status === 'not_submitted' ? 'pending' : 'done',
    },
    {
      key: 'approved',
      label: status === 'rejected' ? 'Rejected' : 'Approved',
      status: status === 'approved' ? 'done' : status === 'rejected' ? 'error' : 'pending',
    },
  ];

  const finish = () => {
    dispatch(setSession({ status: 'authenticated', role: 'owner', setupComplete: true }));
    router.replace('/owner/home');
  };

  return (
    <FormScreen
      title="Verification"
      subtitle="Your dashboard opens after approval"
      onBack={() => router.back()}
      footer={
        <Button
          title="Continue to dashboard"
          size="lg"
          fullWidth
          disabled={status !== 'approved'}
          onPress={finish}
        />
      }
    >
      <Card>
        <StatusTimeline steps={steps} />
      </Card>

      {status === 'rejected' ? (
        <>
          <AppText variant="bodySm" color="danger">
            Your documents were rejected. Please upload clearer copies.
          </AppText>
          <Button
            title="Upload again"
            variant="outline"
            onPress={() => router.replace('/owner-setup/upload-documents')}
          />
        </>
      ) : null}

      {USE_MOCK && status === 'pending' ? (
        <>
          <Button title="Demo: admin approves" variant="outline" onPress={() => dispatch(setSession({ verification: 'approved' }))} />
          <Button title="Demo: admin rejects" variant="ghost" onPress={() => dispatch(setSession({ verification: 'rejected' }))} />
        </>
      ) : null}
    </FormScreen>
  );
}
