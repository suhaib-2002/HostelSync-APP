import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import {
  Input,
  PasswordInput,
  Button,
  AppText,
  SegmentedControl,
  ToggleRow,
} from '@/components/ui';
import { signupSchema, type SignupValues } from '@/schemas/auth';
import { authApi } from '@/services';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSession } from '@/store/slices/authSlice';

export default function Signup() {
  const dispatch = useAppDispatch();
  const storedRole = useAppSelector((s) => s.auth.role);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      role: storedRole ?? 'student',
      acceptTerms: false,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    setServerError(null);
    try {
      await authApi.signup({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
        role: values.role,
        phone: values.phone,
      });
      dispatch(
        setSession({
          status: 'authenticated',
          role: values.role,
          profileComplete: false,
          setupComplete: false,
          userName: values.fullName,
          verification: 'not_submitted',
        }),
      );
      router.replace('/verify-otp');
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Sign up failed');
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <FormScreen
      title="Create account"
      onBack={() => router.back()}
      footer={
        <Button title="Create account" size="lg" fullWidth loading={submitting} onPress={() => onSubmit()} />
      }
    >
      <Controller
        control={control}
        name="role"
        render={({ field }) => (
          <SegmentedControl
            value={field.value}
            onChange={field.onChange}
            options={[
              { label: 'Student', value: 'student' },
              { label: 'Property owner', value: 'owner' },
            ]}
          />
        )}
      />

      <Controller
        control={control}
        name="fullName"
        render={({ field, fieldState }) => (
          <Input
            label="Full name"
            placeholder="e.g. Ayesha Khan"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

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
        name="phone"
        render={({ field }) => (
          <Input
            label="Phone (optional)"
            placeholder="+92 3xx xxxxxxx"
            keyboardType="phone-pad"
            value={field.value ?? ''}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <PasswordInput
            label="Password"
            placeholder="At least 8 characters"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field, fieldState }) => (
          <PasswordInput
            label="Confirm password"
            placeholder="Re-enter your password"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="acceptTerms"
        render={({ field }) => (
          <ToggleRow
            label="I accept the Terms & Privacy Policy"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
      {errors.acceptTerms ? (
        <AppText variant="caption" color="danger">
          {errors.acceptTerms.message}
        </AppText>
      ) : null}

      {serverError ? (
        <AppText variant="bodySm" color="danger">
          {serverError}
        </AppText>
      ) : null}

      <AppText variant="bodySm" color="muted" align="center" onPress={() => router.replace('/login')}>
        Already have an account? Log in
      </AppText>
    </FormScreen>
  );
}