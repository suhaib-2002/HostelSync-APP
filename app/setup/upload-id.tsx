import { useState } from 'react';
import { Image, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { DocumentUploadCard, Button, AppText } from '@/components/ui';
import { pickImage } from '@/utils/pickImage';
import { profileApi } from '@/services';
import { useTheme } from '@/hooks/use-theme';
import { useAppDispatch } from '@/store/hooks';
import { setSession } from '@/store/slices/authSlice';

export default function UploadId() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const [uri, setUri] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onPick = async () => {
    setError(null);
    const picked = await pickImage();
    if (!picked) return;
    setUri(picked);
    setUploading(true);
    try {
      await profileApi.uploadStudentId(picked);
      dispatch(setSession({ verification: 'pending' }));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <FormScreen
      title="Upload student ID"
      subtitle="For verification only — never shown publicly"
      onBack={() => router.back()}
      footer={
        <Button
          title={uploading ? 'Uploading…' : 'Continue'}
          size="lg"
          fullWidth
          loading={uploading}
          disabled={!uri}
          onPress={() => router.replace('/setup/verification-status')}
        />
      }
    >
      <DocumentUploadCard
        label="Student ID card"
        description="Front and back, clear photo"
        required
        uploaded={Boolean(uri)}
        fileName={uri ? 'student-id.jpg' : undefined}
        onPress={onPick}
      />
      {uri ? (
        <Image
          source={{ uri }}
          style={[styles.preview, { borderRadius: theme.radius.md }]}
          resizeMode="cover"
        />
      ) : null}
      {error ? (
        <AppText variant="bodySm" color="danger">
          {error}
        </AppText>
      ) : null}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  preview: {
    width: '100%',
    height: 200,
    backgroundColor: '#ECEDF6',
  },
});