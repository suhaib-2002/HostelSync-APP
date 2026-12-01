import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { Avatar, AppText, EmptyState } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import type { Conversation } from '@/types';

export interface ConversationListProps {
  conversations: Conversation[];
  onPress: (id: string) => void;
}

/** Reusable conversation list (student and owner). */
export function ConversationList({ conversations, onPress }: ConversationListProps) {
  const theme = useTheme();

  return (
    <FlatList
      data={conversations}
      keyExtractor={(c) => c.id}
      contentContainerStyle={styles.list}
      ListEmptyComponent={
        <EmptyState
          icon="chatbubble-ellipses-outline"
          title="No chats yet"
          message="Connect with a roommate to start chatting."
        />
      }
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          onPress={() => onPress(item.id)}
          style={(state) => [styles.row, state.pressed && styles.pressed]}
        >
          <Avatar
            name={item.participantName}
            uri={item.participantAvatarUrl ? { uri: item.participantAvatarUrl } : undefined}
          />
          <View style={styles.text}>
            <View style={styles.titleRow}>
              <AppText variant="label" numberOfLines={1} style={styles.name}>
                {item.participantName}
              </AppText>
              {item.unreadCount > 0 ? (
                <View style={[styles.badge, { backgroundColor: theme.colors.primary }]}>
                  <AppText variant="caption" style={{ color: theme.colors.textOnPrimary }}>
                    {item.unreadCount}
                  </AppText>
                </View>
              ) : null}
            </View>
            {item.lastMessage ? (
              <AppText variant="caption" color="muted" numberOfLines={1}>
                {item.lastMessage}
              </AppText>
            ) : null}
          </View>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  pressed: { opacity: 0.7 },
  text: { flex: 1, marginLeft: 12 },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  name: { flexShrink: 1 },
  badge: {
    marginLeft: 8,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});