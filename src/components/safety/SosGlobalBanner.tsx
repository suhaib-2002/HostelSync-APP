import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SOSBanner } from './SOSBanner';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { resolveSos } from '@/store/slices/safetySlice';

/**
 * Global SOS banner mounted once in the root layout. Renders above every screen
 * while an SOS is active and clears when the user taps "I am safe".
 */
export function SosGlobalBanner() {
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const sos = useAppSelector((s) => s.safety.sos);

  if (!sos || sos.status !== 'active') return null;

  return (
    <View style={[styles.wrap, { top: insets.top }]} pointerEvents="box-none">
      <SOSBanner onSafePress={() => dispatch(resolveSos(sos.id))} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 100,
    elevation: 100,
  },
});