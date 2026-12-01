import { router } from 'expo-router';
import { EmptyState } from '@/components/ui/EmptyState';
import type { VerificationStatus } from '@/types';

/** Shown instead of matches until an administrator approves the student. */
export function VerificationLock({ status }: { status: VerificationStatus }) {
  const message = {
    not_submitted: 'Upload your student card so an administrator can verify you.',
    pending: 'An administrator is reviewing your card. Matching opens after approval.',
    rejected: 'Your card was rejected. Upload a clearer picture.',
    approved: '',
  }[status];

  return (
    <EmptyState
      icon="lock-closed-outline"
      title="Matching is locked"
      message={message}
      actionLabel={status === 'pending' ? 'View status' : 'Verify now'}
      onAction={() =>
        router.push(status === 'pending' ? '/setup/verification-status' : '/setup/upload-id')
      }
    />
  );
}
