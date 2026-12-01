import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from '@/components/ui';
import { RoomCard, type RoomCardProps } from './RoomCard';
import { ScoreBadge } from '@/components/matching/ScoreBadge';

export interface ComboRoomCardProps extends Omit<RoomCardProps, 'footer'> {
  /** Number of compatible students who want this room. */
  roommateCount: number;
  /** Best match score among those students (optional). */
  bestScore?: number;
}

/**
 * Room card used by the "Rooms + roommates" combined search. Identical to
 * RoomCard but appends a strip summarising compatible students and the best
 * match score, so a user sees both the room and who they could share it with.
 */
export function ComboRoomCard({
  roommateCount,
  bestScore,
  ...rest
}: ComboRoomCardProps) {
  const theme = useTheme();

  const footer = (
    <View style={styles.strip}>
      <View style={styles.left}>
        <Ionicons name="people-outline" size={16} color={theme.colors.primary} />
        <AppText variant="bodySm" weight="semibold" style={{ color: theme.colors.primary }}>
          {roommateCount} compatible {roommateCount === 1 ? 'student' : 'students'}
        </AppText>
      </View>
      {typeof bestScore === 'number' ? (
        <View style={styles.right}>
          <AppText variant="caption" color="muted">
            Best
          </AppText>
          <ScoreBadge score={bestScore} size="sm" />
        </View>
      ) : null}
    </View>
  );

  return <RoomCard {...rest} footer={footer} />;
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});