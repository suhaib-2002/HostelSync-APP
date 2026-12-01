import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card, StatusTimeline, type TimelineStep } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSession } from '@/store/slices/authSlice';
import type { VerificationStatus } from '@/types';

export default function OwnerVerification() {
  const dispatch = useAppDispatch();
  const status = (useAppSelector((s) => s.ownerVerification.status) ??
    'pending') as VerificationStatus;

  const steps: TimelineStep[] = [
    {
      key: 'submitted',
      label: 'Submitted',
      description: 'Documents uploaded',
      status: status === 'not_submitted' ? 'pending' : 'done',
    },
    {
      key: 'review',
      label: 'Under review',
      description: 'Usually 1–2 working days',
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
      subtitle="You can enter and save drafts while pending"
      footer={
        <Button title="Continue to dashboard" size="lg" fullWidth onPress={finish} />
      }
    >
      <Card>
        <StatusTimeline steps={steps} />
      </Card>
      <AppText variant="bodySm" color="muted">
        You can publish listings once your documents are approved. Drafts are saved meanwhile.
      </AppText>
    </FormScreen>
  );
}