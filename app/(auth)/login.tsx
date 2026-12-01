import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Input, PasswordInput, Button, AppText } from '@/components/ui';
import { loginSchema, type LoginValues } from '@/schemas/auth';
import { authApi } from '@/services';
import { useAppDispatch } from '@/store/hooks';
import { setSession } from '@/store/slices/authSlice';
import { routeAfterAuth } from '@/utils/navigation';

export default function Login() {
  const dispatch = useAppDispatch();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    setServerError(null);
    try {
      const info = await authApi.login(values);
      dispatch(
        setSession({
          status: 'authenticated',
          role: info.role,
          profileComplete: info.profileComplete,
          setupComplete: info.setupComplete,
          userName: info.userName,
          verification: info.verification,
        }),
      );
      router.replace(routeAfterAuth(info));
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Login failed');
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <FormScreen
      title="Log in"
      onBack={() => router.back()}
      footer={
        <Button title="Log in" size="lg" fullWidth loading={submitting} onPress={() => onSubmit()} />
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

      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <Button
        title="Forgot password?"
        variant="ghost"
        onPress={() => router.push('/forgot-password')}
      />

      {serverError ? (
        <AppText variant="bodySm" color="danger">
          {serverError}
        </AppText>
      ) : null}

      <AppText variant="bodySm" color="muted" align="center" onPress={() => router.replace('/signup')}>
        New here? Create an account
      </AppText>
    </FormScreen>
  );
}