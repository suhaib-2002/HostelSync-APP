import {
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
  type ImageSourcePropType,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { Card, AppText, Chip, Avatar } from '@/components/ui';
import { ScoreBadge } from './ScoreBadge';
import { VerifiedBadge } from './VerifiedBadge';

export interface MatchCardProps {
  name: string;
  age?: number;
  photo?: ImageSourcePropType;
  /** Match score 0-100. */
  score: number;
  verified?: boolean;
  headline?: string;
  area?: string;
  tags?: string[];
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * Summary card for a potential roommate match. Shows identity, the numeric
 * match score (colour-coded), a short "why you match" tag row and an optional
 * verified mark. Tapping opens the full match detail.
 */
export function MatchCard({
  name,
  age,
  photo,
  score,
  verified = false,
  headline,
  area,
  tags,
  onPress,
  style,
}: MatchCardProps) {
  const theme = useTheme();

  return (
    <Card onPress={onPress} style={style}>
      <View style={styles.topRow}>
        <Avatar uri={photo} name={name} sizePreset="lg" />

        <View style={styles.info}>
          <View style={styles.nameRow}>
            <AppText variant="h3" numberOfLines={1} style={styles.name}>
              {name}
              {typeof age === 'number' ? `, ${age}` : ''}
            </AppText>
            {verified ? (
              <View style={styles.verified}>
                <VerifiedBadge compact />
              </View>
            ) : null}
          </View>

          {headline ? (
            <AppText variant="bodySm" color="muted" numberOfLines={1}>
              {headline}
            </AppText>
          ) : null}

          {area ? (
            <View style={styles.metaRow}>
              <Ionicons name="location-outline" size={14} color={theme.colors.textMuted} />
              <AppText variant="caption" color="muted" style={styles.metaText}>
                {area}
              </AppText>
            </View>
          ) : null}
        </View>

        <ScoreBadge score={score} size="md" />
      </View>

      {tags && tags.length > 0 ? (
        <View style={styles.tagRow}>
          {tags.map((tag) => (
            <Chip key={tag} label={tag} size="sm" variant="soft" color="primary" />
          ))}
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    flexShrink: 1,
  },
  verified: {
    marginLeft: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  metaText: {
    marginLeft: 2,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
});