import { useLocalSearchParams } from 'expo-router';
import { ConversationView } from '@/components/chat';

export default function OwnerConversation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ConversationView conversationId={String(id)} me="o1" />;
}