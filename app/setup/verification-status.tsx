import { useEffect } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card, StatusTimeline, type TimelineStep } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSession } from '@/store/slices/authSlice';
import { authApi, USE_MOCK } from '@/services';

export default function VerificationStatusScreen() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((s) => s.auth.verification);
  const profileComplete = useAppSelector((s) => s.auth.profileComplete);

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
      description: 'Student card uploaded',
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

  return (
    <FormScreen
      title="Verification status"
      subtitle="Matching opens after approval"
      onBack={() => router.back()}
      footer={
        <Button
          title="Continue"
          size="lg"
          fullWidth
          disabled={status !== 'approved'}
          onPress={() => router.replace(profileComplete ? '/home' : '/setup/basics')}
        />
      }
    >
      <Card>
        <StatusTimeline steps={steps} />
      </Card>

      {status === 'rejected' ? (
        <>
          <AppText variant="bodySm" color="danger">
            Your card was rejected. Please upload a clearer picture.
          </AppText>
          <Button title="Upload again" variant="outline" onPress={() => router.replace('/setup/upload-id')} />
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
