import { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, EmptyState } from '@/components/ui';
import { PollCard } from '@/components/chat';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { votePoll } from '@/store/slices/pollsSlice';
import { fetchConversations } from '@/store/slices/chatSlice';
import { useTheme } from '@/hooks/use-theme';

export default function PollResults() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { id, pollId } = useLocalSearchParams<{ id: string; pollId: string }>();

  const conversation = useAppSelector((s) =>
    s.chat.conversations.find((c) => c.id === String(id)),
  );
  const poll = useAppSelector(
    (s) => s.polls.byId[String(pollId)] ?? conversation?.polls?.find((p) => p.id === String(pollId)),
  );

  useEffect(() => {
    dispatch(fetchConversations());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Poll results" onBack={() => router.back()} />
      {poll ? (
        <ScrollView contentContainerStyle={styles.content}>
          <PollCard
            question={poll.question}
            options={poll.options}
            status={poll.status}
            selectedId={poll.selectedOptionId}
            onOptionPress={(optionId) => dispatch(votePoll({ pollId: String(pollId), optionId }))}
          />
        </ScrollView>
      ) : (
        <EmptyState icon="stats-chart-outline" title="Poll not found" />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
});