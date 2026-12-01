import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/components/ui';
import { ConversationList } from '@/components/chat';
import { SOSShieldButton } from '@/components/safety';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchConversations } from '@/store/slices/chatSlice';
import { useTheme } from '@/hooks/use-theme';

export default function ChatTab() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const conversations = useAppSelector((s) => s.chat.conversations);

  useEffect(() => {
    dispatch(fetchConversations());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Chat"
        right={<SOSShieldButton onPress={() => router.push('/safety/sos')} />}
      />
      <View style={styles.flex}>
        <ConversationList
          conversations={conversations}
          onPress={(id) => router.push(`/chat/${id}`)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
});