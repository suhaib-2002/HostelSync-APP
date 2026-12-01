import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';

export interface FormScreenProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  children: ReactNode;
  /** Primary action, rendered at the end of the scroll content. */
  footer?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Scrollable form layout with header and keyboard handling. Used by the auth
 * screens and any future form-heavy screen.
 */
export function FormScreen({
  title,
  subtitle,
  onBack,
  children,
  footer,
  containerStyle,
}: FormScreenProps) {
  const theme = useTheme();

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: theme.colors.background }, containerStyle]}
    >
      <ScreenHeader title={title} subtitle={subtitle} onBack={onBack} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.form}>{children}</View>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  form: { gap: 16 },
  footer: { marginTop: 24 },
});