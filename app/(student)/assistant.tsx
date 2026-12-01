import { useRef, useState, type ComponentRef } from 'react';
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
import { ScreenHeader, Chip } from '@/components/ui';
import { ChatBubble } from '@/components/chat';
import { useTheme } from '@/hooks/use-theme';

interface Msg {
  id: string;
  text: string;
  own: boolean;
}

const SUGGESTIONS = [
  'How are matches calculated?',
  'Is my number private?',
  'How do I report someone?',
];

function reply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('match') || q.includes('score')) {
    return 'We compare lifestyle preferences, deal-breakers and schedules to score compatibility from 0–100.';
  }
  if (q.includes('number') || q.includes('private') || q.includes('phone')) {
    return 'Your phone number and photos stay hidden until you both accept a connection.';
  }
  if (q.includes('report') || q.includes('block')) {
    return 'Open a chat, tap the menu (⋮) and choose Report or Block. You can also use the Safety hub.';
  }
  if (q.includes('sos') || q.includes('emergency')) {
    return 'Tap the shield in the header, then hold for 3 seconds to alert your trusted contacts.';
  }
  if (q.includes('room') || q.includes('rent')) {
    return 'The Rooms tab lists beds and rooms with filters for rent, facilities and house rules.';
  }
  if (q.includes('roommate') || q.includes('living') || q.includes('chore') || q.includes('bill')) {
    return 'Use the Living tab to manage agreements, chores and shared bills with your roommate.';
  }
  return 'I can help with matches, privacy, safety, rooms and living together. Try one of the suggested questions.';
}

export default function Assistant() {
  const theme = useTheme();
  const [messages, setMessages] = useState<Msg[]>([
    { id: 'm0', text: 'Hi! I’m the HostelSync assistant. How can I help?', own: false },
  ]);
  const [text, setText] = useState('');
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const seq = useRef(0);

  const send = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    seq.current += 1;
    const stamp = seq.current;
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, text: trimmed, own: true },
      { id: `b-${stamp}`, text: reply(trimmed), own: false },
    ]);
    setText('');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Assistant" onBack={() => router.back()} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.thread}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
        >
          {messages.map((message) => (
            <ChatBubble key={message.id} text={message.text} own={message.own} />
          ))}

          {messages.length <= 1 ? (
            <View style={styles.suggestions}>
              {SUGGESTIONS.map((suggestion) => (
                <Chip key={suggestion} label={suggestion} onPress={() => send(suggestion)} />
              ))}
            </View>
          ) : null}
        </ScrollView>

        <View
          style={[
            styles.inputBar,
            { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border },
          ]}
        >
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Ask me anything"
            placeholderTextColor={theme.colors.textMuted}
            style={[styles.input, { color: theme.colors.text }]}
            onSubmitEditing={() => send(text)}
            returnKeyType="send"
          />
          <Pressable accessibilityRole="button" onPress={() => send(text)} hitSlop={8}>
            <Ionicons name="send" size={22} color={theme.colors.primary} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  thread: { padding: 16, gap: 4 },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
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
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
});