import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { Card, AppText, StatusPill, type StatusPillTone } from '@/components/ui';

export type BedStatus = 'available' | 'occupied' | 'requested' | 'maintenance';

export interface BedTileProps {
  /** e.g. "Bed 1". */
  label: string;
  status: BedStatus;
  price?: string;
  occupantName?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

const statusMeta: Record<BedStatus, { tone: StatusPillTone; label: string; icon: keyof typeof Ionicons.glyphMap }> = {
  available: { tone: 'success', label: 'Available', icon: 'bed-outline' },
  occupied: { tone: 'info', label: 'Occupied', icon: 'bed-outline' },
  requested: { tone: 'warning', label: 'Requested', icon: 'bed-outline' },
  maintenance: { tone: 'neutral', label: 'Maintenance', icon: 'construct-outline' },
};

/**
 * Compact tile for the owner's "manage beds" screen. Shows the bed label,
 * colour-coded status and, when occupied, the current occupant.
 */
export function BedTile({ label, status, price, occupantName, onPress, style }: BedTileProps) {
  const theme = useTheme();
  const meta = statusMeta[status];

  return (
    <Card onPress={onPress} style={[styles.card, style]}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceAlt, borderRadius: theme.radius.md }]}>
        <Ionicons name={meta.icon} size={22} color={theme.colors.textMuted} />
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <AppText variant="label" numberOfLines={1} style={styles.title}>
            {label}
          </AppText>
          <StatusPill label={meta.label} tone={meta.tone} />
        </View>
        {occupantName ? (
          <AppText variant="caption" color="muted" numberOfLines={1}>
            {occupantName}
          </AppText>
        ) : price ? (
          <AppText variant="caption" color="muted" numberOfLines={1}>
            {price}
          </AppText>
        ) : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  iconWrap: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    marginLeft: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    flexShrink: 1,
    marginRight: 8,
  },
});