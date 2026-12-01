import { useEffect } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card, StatusTimeline, type TimelineStep } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMyProfile } from '@/store/slices/profileSlice';
import type { VerificationStatus } from '@/types';

export default function VerificationStatusScreen() {
  const dispatch = useAppDispatch();
  const status = (useAppSelector((s) => s.profile.me?.verification) ??
    'pending') as VerificationStatus;

  useEffect(() => {
    dispatch(fetchMyProfile());
  }, [dispatch]);

  const steps: TimelineStep[] = [
    {
      key: 'submitted',
      label: 'Submitted',
      description: 'Student ID uploaded',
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

  return (
    <FormScreen
      title="Verification status"
      subtitle="You can keep setting up while we review"
      onBack={() => router.back()}
      footer={
        <Button
          title="Continue to profile"
          size="lg"
          fullWidth
          onPress={() => router.replace('/setup/basics')}
        />
      }
    >
      <Card>
        <StatusTimeline steps={steps} />
      </Card>

      {status === 'pending' ? (
        <AppText variant="bodySm" color="muted">
          Verification is pending. You can finish your profile and start matching in the meantime.
        </AppText>
      ) : null}

      {status === 'rejected' ? (
        <>
          <AppText variant="bodySm" color="danger">
            Your ID was rejected. Please re-upload a clearer image.
          </AppText>
          <Button
            title="Re-upload ID"
            variant="outline"
            onPress={() => router.replace('/setup/upload-id')}
          />
        </>
      ) : null}
    </FormScreen>
  );
}