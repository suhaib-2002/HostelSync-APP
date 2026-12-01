import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card } from '@/components/ui';
import { STUDY_STYLE_OPTIONS, labelFor } from '@/constants/options';
import { useAppSelector } from '@/store/hooks';

export default function Summary() {
  const result = useAppSelector((s) => s.test.result);
  const draft = useAppSelector((s) => s.setup.draft);

  const stated = draft.lifestyle?.studyStyle;
  const observed = result?.observedStyle ?? draft.lifestyle?.studyStyle;

  return (
    <FormScreen
      title="Your summary"
      subtitle="Stated vs observed"
      onBack={() => router.back()}
      footer={
        <Button
          title="Continue to matches"
          size="lg"
          fullWidth
          onPress={() => router.replace('/matches')}
        />
      }
    >
      <Card>
        <AppText variant="label" color="muted">
          What you said
        </AppText>
        <AppText variant="h3">{stated ? labelFor(STUDY_STYLE_OPTIONS, stated) : 'Not set'}</AppText>
      </Card>

      <Card>
        <AppText variant="label" color="muted">
          What your answers suggest
        </AppText>
        <AppText variant="h3" color="primary">
          {observed ? labelFor(STUDY_STYLE_OPTIONS, observed) : '\u2014'}
        </AppText>
      </Card>

      <AppText variant="bodySm" color="muted" align="center">
        This helps us match you with roommates who fit your real routine.
      </AppText>
    </FormScreen>
  );
}