import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { DocumentUploadCard, Button } from '@/components/ui';
import { pickImage } from '@/utils/pickImage';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setIdCard, setOwnershipProof, setStep } from '@/store/slices/ownerVerificationSlice';
import { setSession } from '@/store/slices/authSlice';

export default function UploadDocuments() {
  const dispatch = useAppDispatch();
  const { idCardUrl, ownershipProofUrl } = useAppSelector((s) => s.ownerVerification);

  const pick = async (kind: 'id' | 'proof') => {
    const uri = await pickImage();
    if (!uri) return;
    if (kind === 'id') dispatch(setIdCard(uri));
    else dispatch(setOwnershipProof(uri));
  };

  const next = () => {
    dispatch(setStep(2));
    dispatch(setSession({ verification: 'pending' }));
    router.push('/owner-setup/verification-status');
  };

  return (
    <FormScreen
      title="Upload documents"
      subtitle="For verification only"
      footer={
        <Button
          title="Next"
          size="lg"
          fullWidth
          disabled={!idCardUrl || !ownershipProofUrl}
          onPress={next}
        />
      }
    >
      <DocumentUploadCard
        label="Owner ID card"
        description="CNIC or passport"
        required
        uploaded={Boolean(idCardUrl)}
        fileName={idCardUrl ? 'owner-id.jpg' : undefined}
        onPress={() => pick('id')}
      />
      <DocumentUploadCard
        label="Proof of ownership"
        description="Ownership deed or rent agreement"
        required
        uploaded={Boolean(ownershipProofUrl)}
        fileName={ownershipProofUrl ? 'proof.jpg' : undefined}
        onPress={() => pick('proof')}
      />
    </FormScreen>
  );
}