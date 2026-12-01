import { useState } from 'react';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card, ToggleRow } from '@/components/ui';

const QUESTIONS = [
  'Quiet hours are 10 PM – 7 AM',
  'Guests allowed with 24h notice',
  'Rent and utilities split equally',
  'Chores rotate weekly',
];

export default function AgreementQuestions() {
  const [selected, setSelected] = useState<string[]>([QUESTIONS[0]]);

  const toggle = (question: string) =>
    setSelected((prev) =>
      prev.includes(question) ? prev.filter((q) => q !== question) : [...prev, question],
    );

  return (
    <FormScreen
      title="Agreement questions"
      onBack={() => router.back()}
      footer={
        <Button
          title="Continue"
          size="lg"
          fullWidth
          onPress={() => router.push('/living/agreement/draft')}
        />
      }
    >
      <AppText variant="bodySm" color="muted">
        Choose the rules you both agree on.
      </AppText>
      <Card padded={false}>
        {QUESTIONS.map((question) => (
          <ToggleRow
            key={question}
            label={question}
            value={selected.includes(question)}
            onChange={() => toggle(question)}
          />
        ))}
      </Card>
    </FormScreen>
  );
}