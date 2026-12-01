import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { OTPInput, Button, AppText } from '@/components/ui';
import { authApi } from '@/services';
import { useAppSelector } from '@/store/hooks';

const RESEND_SECONDS = 30;

export default function VerifyOtp() {
  const role = useAppSelector((s) => s.auth.role);
  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const verify = async (value: string) => {
    if (value.length < 6) return;
    setVerifying(true);
    setError(null);
    try {
      const result = await authApi.verifyOtp(value);
      if (result.verified) {
        router.replace(role === 'owner' ? '/owner-setup/basics' : '/setup/upload-id');
      } else {
        setError('That code is not valid. Try again.');
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Verification failed');
    } finally {
      setVerifying(false);
    }
  };

  const resend = async () => {
    try {
      await authApi.resendOtp();
      setSeconds(RESEND_SECONDS);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not resend code');
    }
  };

  return (
    <FormScreen
      title="Verify your email"
      subtitle="Enter the 6-digit code we sent you"
      onBack={() => router.back()}
    >
      <OTPInput value={code} onChange={setCode} onComplete={verify} error={Boolean(error)} autoFocus />
      {error ? (
        <AppText variant="bodySm" color="danger" align="center">
          {error}
        </AppText>
      ) : null}
      <Button
        title="Verify"
        size="lg"
        fullWidth
        loading={verifying}
        disabled={code.length < 6}
        onPress={() => verify(code)}
      />
      <Button
        title={seconds > 0 ? `Resend code in ${seconds}s` : 'Resend code'}
        variant="ghost"
        disabled={seconds > 0}
        onPress={resend}
      />
    </FormScreen>
  );
}