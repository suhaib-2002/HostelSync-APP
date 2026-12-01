import { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { AppText, Button, Card } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { recordAnswer, submitTest } from '@/store/slices/testSlice';
import { useTheme } from '@/hooks/use-theme';

const QUESTION_SECONDS = 30;

interface QuestionBodyProps {
  index: number;
  total: number;
  scenario: string;
  options: string[];
  onAnswer: (optionIndex: number, secondsTaken: number) => void;
}

function QuestionBody({ index, total, scenario, options, onAnswer }: QuestionBodyProps) {
  const theme = useTheme();
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const progress = timeLeft / QUESTION_SECONDS;
  const urgent = timeLeft <= 5;

  const pick = (i: number) => {
    setSelected(i);
    onAnswer(i, Math.max(0, QUESTION_SECONDS - timeLeft));
  };

  return (
    <FormScreen title={`Question ${index + 1} of ${total}`} onBack={() => router.back()}>
      <View style={styles.timerRow}>
        <View
          style={[
            styles.track,
            { backgroundColor: theme.colors.surfaceSunken, borderRadius: theme.radius.round },
          ]}
        >
          <View
            style={[
              styles.fill,
              {
                width: `${progress * 100}%`,
                backgroundColor: urgent ? theme.colors.warning : theme.colors.primary,
                borderRadius: theme.radius.round,
              },
            ]}
          />
        </View>
        <AppText variant="label" color={urgent ? 'warning' : 'muted'}>
          {timeLeft}s
        </AppText>
      </View>

      <AppText variant="h3">{scenario}</AppText>

      <View style={styles.options}>
        {options.map((option, i) => (
          <Card
            key={i}
            onPress={() => pick(i)}
            borderColor={selected === i ? theme.colors.primary : undefined}
          >
            <AppText variant="body">{option}</AppText>
          </Card>
        ))}
      </View>
    </FormScreen>
  );
}

export default function TestQuestion() {
  const dispatch = useAppDispatch();
  const { number } = useLocalSearchParams<{ number: string }>();

  const index = Math.max(0, (parseInt(String(number), 10) || 1) - 1);
  const questions = useAppSelector((s) => s.test.questions);
  const answers = useAppSelector((s) => s.test.answers);
  const question = questions[index];

  const handleAnswer = async (optionIndex: number, secondsTaken: number) => {
    if (!question) return;
    const newAnswer = { questionId: question.id, optionIndex, secondsTaken };
    const nextAnswers = [...answers.filter((a) => a.questionId !== question.id), newAnswer];
    dispatch(recordAnswer(newAnswer));

    if (index >= questions.length - 1) {
      await dispatch(submitTest(nextAnswers));
      router.replace('/setup/summary');
    } else {
      router.replace(`/setup/test/${index + 2}`);
    }
  };

  if (!question) {
    return (
      <FormScreen title="Lifestyle test" onBack={() => router.back()}>
        <AppText variant="body" align="center">
          No question loaded.
        </AppText>
        <Button title="Go to test intro" onPress={() => router.replace('/setup/test-intro')} />
      </FormScreen>
    );
  }

  return (
    <QuestionBody
      key={index}
      index={index}
      total={questions.length}
      scenario={question.scenario}
      options={question.options}
      onAnswer={(optionIndex, secondsTaken) => {
        void handleAnswer(optionIndex, secondsTaken);
      }}
    />
  );
}

const styles = StyleSheet.create({
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  track: {
    flex: 1,
    height: 8,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
  options: {
    gap: 12,
  },
});