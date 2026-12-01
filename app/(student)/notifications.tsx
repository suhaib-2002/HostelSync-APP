import { useEffect } from 'react';
import { View, FlatList, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader, AppText, EmptyState, Skeleton } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchNotifications, markRead, markAllRead } from '@/store/slices/notificationsSlice';
import { useTheme } from '@/hooks/use-theme';
import type { AppNotification } from '@/types';

const iconFor = (type: AppNotification['type']): keyof typeof Ionicons.glyphMap => {
  switch (type) {
    case 'message':
      return 'chatbubble-outline';
    case 'match':
      return 'heart-outline';
    case 'request':
      return 'swap-horizontal-outline';
    default:
      return 'notifications-outline';
  }
};

export default function Notifications() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((s) => s.notifications);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const hasUnread = items.some((n) => !n.read);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader
        title="Notifications"
        onBack={() => router.back()}
        right={
          hasUnread ? (
            <Pressable hitSlop={8} onPress={() => dispatch(markAllRead())}>
              <AppText variant="label" color="primary">
                Mark all read
              </AppText>
            </Pressable>
          ) : undefined
        }
      />

      {status === 'loading' && items.length === 0 ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={72} />
          <Skeleton width="100%" height={72} />
          <Skeleton width="100%" height={72} />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <EmptyState icon="notifications-outline" title="No notifications" />
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => dispatch(markRead(item.id))}
              style={[
                styles.row,
                { backgroundColor: item.read ? theme.colors.surface : theme.colors.primarySoft },
              ]}
            >
              <Ionicons name={iconFor(item.type)} size={20} color={theme.colors.primary} />
              <View style={styles.text}>
                <AppText variant="label">{item.title}</AppText>
                <AppText variant="caption" color="muted">
                  {item.body}
                </AppText>
              </View>
              {!item.read ? (
                <View style={[styles.dot, { backgroundColor: theme.colors.primary }]} />
              ) : null}
            </Pressable>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  list: { padding: 16, gap: 8 },
  loading: { padding: 16, gap: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
  },
  text: { flex: 1, marginLeft: 12 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});