import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, Button } from '@/components/ui';
import { BrandMark } from '@/components/layouts/BrandMark';
import { useAppDispatch } from '@/store/hooks';
import { setRole } from '@/store/slices/authSlice';
import { theme } from '@/theme';

export default function Welcome() {
  const dispatch = useAppDispatch();

  const choose = (role: 'student' | 'owner') => {
    dispatch(setRole(role));
    router.push('/signup');
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.hero}>
        <BrandMark />
      </SafeAreaView>
      <SafeAreaView edges={['bottom']} style={styles.sheet}>
        <AppText variant="h2">Find a roommate you can actually live with.</AppText>
        <AppText variant="bodySm" color="muted">
          Same-gender matching with members verified by an admin.
        </AppText>
        <Button title="I'm a student" variant="accent" size="lg" fullWidth onPress={() => choose('student')} />
        <Button title="I'm a property owner" variant="outline" size="lg" fullWidth onPress={() => choose('owner')} />
        <Button title="I already have an account" variant="ghost" fullWidth onPress={() => router.push('/login')} />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.primary },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  sheet: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    padding: 24,
    gap: 12,
  },
});
