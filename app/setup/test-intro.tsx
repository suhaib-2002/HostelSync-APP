import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchTestQuestions } from '@/store/slices/testSlice';

export default function TestIntro() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((s) => s.test.status);

  const start = async () => {
    await dispatch(fetchTestQuestions());
    router.replace('/setup/test/1');
  };

  return (
    <FormScreen
      title="Lifestyle test"
      onBack={() => router.back()}
      footer={
        <Button
          title="Start test"
          size="lg"
          fullWidth
          loading={status === 'loading'}
          onPress={start}
        />
      }
    >
      <AppText variant="h2">Answer as you really are</AppText>
      <AppText variant="bodySm" color="muted">
        A few quick scenarios based on real life. There are no right or wrong answers — we
        compare what you say with what your choices reveal, then use that to match you with
        compatible roommates.
      </AppText>

      <Card>
        <AppText variant="bodySm" weight="semibold">
          How it works
        </AppText>
        <AppText variant="bodySm" color="muted" style={{ marginTop: 4 }}>
          {'\u2022'} 30 seconds per question{'\n'}
          {'\u2022'} Answer honestly{'\n'}
          {'\u2022'} See your stated vs observed summary at the end
        </AppText>
      </Card>
    </FormScreen>
  );
}