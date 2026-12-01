import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  View,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader, Skeleton, AppText, useToast } from '@/components/ui';
import { ChatBubble } from './ChatBubble';
import { PollCard } from './PollCard';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { openConversation, sendChatMessage } from '@/store/slices/chatSlice';
import { votePoll } from '@/store/slices/pollsSlice';
import { useTheme } from '@/hooks/use-theme';

export interface ConversationViewProps {
  conversationId: string;
  /** Current user's id, to align own messages (student = s1, owner = o1). */
  me: string;
}

function formatTime(iso: string): string {
  const date = new Date(iso);
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  danger?: boolean;
  onPress: () => void;
}

function MenuItem({ icon, label, danger, onPress }: MenuItemProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={(state) => [styles.menuItem, state.pressed && styles.pressed]}
    >
      <Ionicons
        name={icon}
        size={18}
        color={danger ? theme.colors.danger : theme.colors.text}
      />
      <View style={styles.menuItemText}>
        <AppText variant="bodySm" color={danger ? 'danger' : 'default'}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

/** Reusable chat thread with header menu (block / report / share / agreement). */
export function ConversationView({ conversationId, me }: ConversationViewProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const toast = useToast();

  const conversation = useAppSelector((s) =>
    s.chat.conversations.find((c) => c.id === conversationId),
  );
  const pollsById = useAppSelector((s) => s.polls.byId);

  const [text, setText] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  useEffect(() => {
    dispatch(openConversation(conversationId));
  }, [dispatch, conversationId]);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [conversation?.messages.length]);

  const send = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setText('');
    await dispatch(sendChatMessage({ conversationId, text: trimmed }));
  };

  if (!conversation) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <ScreenHeader title="Chat" onBack={() => router.back()} />
        <View style={styles.loading}>
          <Skeleton width="70%" height={40} />
          <Skeleton width="100%" height={160} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title={conversation.participantName}
        onBack={() => router.back()}
        right={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="More options"
            hitSlop={8}
            onPress={() => setMenuOpen((v) => !v)}
          >
            <Ionicons name="ellipsis-vertical" size={22} color={theme.colors.text} />
          </Pressable>
        }
      />

      {menuOpen ? (
        <>
          <Pressable style={styles.backdrop} onPress={() => setMenuOpen(false)} />
          <View style={[styles.menu, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <MenuItem
              icon="share-social-outline"
              label="Share my number"
              onPress={() => {
                setMenuOpen(false);
                toast.showToast('Number shared', 'success');
              }}
            />
            <MenuItem
              icon="flag-outline"
              label="Report"
              onPress={() => {
                setMenuOpen(false);
                router.push('/safety/report');
              }}
            />
            <MenuItem
              icon="ban-outline"
              label="Block"
              danger
              onPress={() => {
                setMenuOpen(false);
                toast.showToast('User blocked', 'info');
                router.back();
              }}
            />
            <MenuItem
              icon="document-text-outline"
              label="Start living agreement"
              onPress={() => {
                setMenuOpen(false);
                router.push('/living/agreement/questions');
              }}
            />
          </View>
        </>
      ) : null}

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.thread}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
        >
          {conversation.messages.map((message) => (
            <ChatBubble
              key={message.id}
              text={message.text}
              own={message.senderId === me}
              timestamp={formatTime(message.createdAt)}
              status={message.status}
            />
          ))}

          {conversation.polls?.map((poll) => {
            const current = pollsById[poll.id] ?? poll;
            return (
              <PollCard
                key={poll.id}
                question={current.question}
                options={current.options}
                status={current.status}
                selectedId={current.selectedOptionId}
                onOptionPress={(optionId) =>
                  dispatch(votePoll({ pollId: poll.id, optionId }))
                }
                onViewResults={() => router.push(`/chat/${conversationId}/poll/${poll.id}`)}
              />
            );
          })}
        </ScrollView>

        <View style={[styles.inputBar, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Create poll"
            hitSlop={8}
            onPress={() => router.push(`/chat/${conversationId}/new-poll`)}
          >
            <Ionicons name="add-circle-outline" size={26} color={theme.colors.primary} />
          </Pressable>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Message"
            placeholderTextColor={theme.colors.textMuted}
            style={[styles.input, { color: theme.colors.text }]}
            multiline
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Send"
            disabled={!text.trim()}
            onPress={send}
            hitSlop={8}
            style={styles.sendBtn}
          >
            <Ionicons
              name="send"
              size={22}
              color={text.trim() ? theme.colors.primary : theme.colors.textMuted}
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  loading: { padding: 16, gap: 12 },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  menu: {
    position: 'absolute',
    top: 56,
    right: 12,
    minWidth: 220,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 4,
    boxShadow: '0px 8px 24px -4px rgba(33, 28, 84, 0.14)',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  menuItemText: { marginLeft: 12 },
  pressed: { opacity: 0.6 },
  thread: { padding: 16, gap: 4 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    gap: 8,
  },
  input: {
    flex: 1,
    maxHeight: 120,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ECEDF6',
  },
  sendBtn: { padding: 6 },
});