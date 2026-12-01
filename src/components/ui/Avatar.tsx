import { View, StyleSheet, Image, type ImageSourcePropType, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface AvatarProps {
  uri?: ImageSourcePropType;
  name?: string;
  size?: number;
  sizePreset?: 'sm' | 'md' | 'lg';
  verified?: boolean;
  style?: StyleProp<ViewStyle>;
  showOnline?: boolean;
}

const presetMap = { sm: 40, md: 56, lg: 80 };

export function Avatar({
  uri,
  name,
  size,
  sizePreset = 'md',
  verified = false,
  showOnline = false,
  style,
}: AvatarProps) {
  const theme = useTheme();
  const dims = size ?? presetMap[sizePreset];

  const initials = (name ?? '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n.charAt(0).toUpperCase())
    .join('');

  return (
    <View style={[styles.wrap, { width: dims, height: dims, borderRadius: dims / 2 }, style]}>
      {uri ? (
        <Image
          source={uri}
          style={[styles.img, { width: dims, height: dims, borderRadius: dims / 2 }]}
          accessibilityLabel={name ? `${name} avatar` : 'Avatar'}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            {
              width: dims,
              height: dims,
              borderRadius: dims / 2,
              backgroundColor: theme.colors.primarySoft,
            },
          ]}
        >
          <AppText variant="h3" color="primary" weight="bold">
            {initials || '?'}
          </AppText>
        </View>
      )}

      {verified ? (
        <View
          style={[
            styles.badge,
            {
              backgroundColor: theme.colors.success,
              width: dims * 0.34,
              height: dims * 0.34,
              borderRadius: dims * 0.17,
              borderColor: theme.colors.surface,
              borderWidth: 2,
            },
          ]}
        >
          <Ionicons name="checkmark" size={dims * 0.2} color={theme.colors.textOnPrimary} />
        </View>
      ) : null}

      {showOnline ? (
        <View
          style={[
            styles.onlineDot,
            {
              backgroundColor: theme.colors.success,
              borderColor: theme.colors.surface,
              width: dims * 0.28,
              height: dims * 0.28,
              borderRadius: dims * 0.14,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
  },
  img: {},
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});