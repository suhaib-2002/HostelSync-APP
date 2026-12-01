import { useState } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Input, Button, AppText } from '@/components/ui';
import { useAppDispatch } from '@/store/hooks';
import { setStep } from '@/store/slices/ownerVerificationSlice';

export default function OwnerBasics() {
  const dispatch = useAppDispatch();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('');
  const [error, setError] = useState<string | null>(null);

  const next = () => {
    if (!fullName.trim() || !businessName.trim() || !city.trim()) {
      setError('Please fill in your name, business name and city.');
      return;
    }
    setError(null);
    dispatch(setStep(1));
    router.push('/owner-setup/upload-documents');
  };

  return (
    <FormScreen
      title="Owner basics"
      subtitle="Tell us about you and your property"
      footer={<Button title="Next" size="lg" fullWidth onPress={next} />}
    >
      <Input label="Full name" placeholder="e.g. Hassan Raza" value={fullName} onChangeText={setFullName} />
      <Input
        label="Phone"
        placeholder="+92 3xx xxxxxxx"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <Input
        label="Hostel / business name"
        placeholder="e.g. Palm Court Hostel"
        value={businessName}
        onChangeText={setBusinessName}
      />
      <Input label="City" placeholder="e.g. Lahore" value={city} onChangeText={setCity} />

      {error ? (
        <AppText variant="bodySm" color="danger">
          {error}
        </AppText>
      ) : null}
    </FormScreen>
  );
}