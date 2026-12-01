import { useLocalSearchParams } from 'expo-router';
import { ConversationView } from '@/components/chat';

export default function Conversation() {
  const { id, me } = useLocalSearchParams<{ id: string; me?: string }>();
  return <ConversationView conversationId={String(id)} me={me ?? 's1'} />;
}