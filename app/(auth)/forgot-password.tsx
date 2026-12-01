import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Input, Button, AppText } from '@/components/ui';
import { forgotSchema, type ForgotValues } from '@/schemas/auth';
import { authApi } from '@/services';

export default function ForgotPassword() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit } = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    setError(null);
    try {
      await authApi.forgotPassword(values.email);
      setSent(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Request failed');
    } finally {
      setSubmitting(false);
    }
  });

  if (sent) {
    return (
      <FormScreen title="Check your email" onBack={() => router.back()}>
        <AppText variant="body" align="center">
          We sent a password reset link to your email.
        </AppText>
        <Button title="Back to log in" size="lg" fullWidth onPress={() => router.replace('/login')} />
      </FormScreen>
    );
  }

  return (
    <FormScreen
      title="Forgot password"
      subtitle="We'll email you a reset link"
      onBack={() => router.back()}
      footer={
        <Button title="Send reset link" size="lg" fullWidth loading={submitting} onPress={() => onSubmit()} />
      }
    >
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <Input
            label="Email"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />
      {error ? (
        <AppText variant="bodySm" color="danger">
          {error}
        </AppText>
      ) : null}
    </FormScreen>
  );
}