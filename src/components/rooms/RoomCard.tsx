import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
  type ImageSourcePropType,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { Card, AppText, Chip } from '@/components/ui';
import { VerifiedBadge } from '@/components/matching/VerifiedBadge';

export interface RoomCardProps {
  title: string;
  area: string;
  city?: string;
  /** Formatted price, e.g. "Rs 12,000". */
  price: string;
  priceSuffix?: string;
  bedsAvailable?: number;
  totalBeds?: number;
  image?: ImageSourcePropType;
  facilities?: string[];
  verified?: boolean;
  distanceKm?: number;
  /** Optional footer slot (e.g. the roommate strip used by ComboRoomCard). */
  footer?: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * Card for a room / bed listing. Shows a cover image with a beds-left pill and
 * verified mark, the price, location and facility chips. Accepts an optional
 * footer so variants (e.g. rooms + roommates) can extend it without duplicating
 * the card shell.
 */
export function RoomCard({
  title,
  area,
  city,
  price,
  priceSuffix,
  bedsAvailable,
  totalBeds,
  image,
  facilities,
  verified = false,
  distanceKm,
  footer,
  onPress,
  style,
}: RoomCardProps) {
  const theme = useTheme();

  return (
    <Card padded={false} onPress={onPress} style={[styles.card, style]}>
      {image ? (
        <View style={[styles.imageWrap, { borderTopLeftRadius: theme.radius.lg - 1, borderTopRightRadius: theme.radius.lg - 1 }]}>
          <Image source={image} style={styles.image} resizeMode="cover" />
          <View style={styles.overlayTop}>
            {verified ? <VerifiedBadge label="Verified" /> : null}
          </View>
          {typeof bedsAvailable === 'number' ? (
            <View style={[styles.bedsPill, { backgroundColor: theme.colors.primary }]}>
              <AppText variant="caption" weight="bold" style={{ color: theme.colors.textOnPrimary }}>
                {bedsAvailable} {bedsAvailable === 1 ? 'bed' : 'beds'} left
              </AppText>
            </View>
          ) : null}
        </View>
      ) : null}

      <View style={styles.body}>
        <AppText variant="h3" numberOfLines={1}>
          {title}
        </AppText>

        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={14} color={theme.colors.textMuted} />
          <AppText variant="caption" color="muted" numberOfLines={1} style={styles.metaText}>
            {area}
            {city ? `, ${city}` : ''}
          </AppText>
          {typeof distanceKm === 'number' ? (
            <>
              <Ionicons name="navigate-outline" size={13} color={theme.colors.textMuted} style={styles.metaGap} />
              <AppText variant="caption" color="muted">
                {distanceKm} km
              </AppText>
            </>
          ) : null}
        </View>

        <View style={styles.priceRow}>
          <AppText variant="h3" color="primary">
            {price}
            {priceSuffix ? ` ${priceSuffix}` : ''}
          </AppText>
          {typeof totalBeds === 'number' ? (
            <AppText variant="caption" color="muted">
              {totalBeds} beds total
            </AppText>
          ) : null}
        </View>

        {facilities && facilities.length > 0 ? (
          <View style={styles.facilityRow}>
            {facilities.map((f) => (
              <Chip key={f} label={f} size="sm" variant="outline" />
            ))}
          </View>
        ) : null}
      </View>

      {footer ? <View style={[styles.footer, { borderTopColor: theme.colors.border }]}>{footer}</View> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
  imageWrap: {
    height: 160,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlayTop: {
    position: 'absolute',
    top: 12,
    left: 12,
  },
  bedsPill: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  body: {
    padding: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  metaGap: {
    marginLeft: 12,
  },
  metaText: {
    marginLeft: 2,
    flexShrink: 1,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  facilityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  footer: {
    borderTopWidth: 1,
  },
});