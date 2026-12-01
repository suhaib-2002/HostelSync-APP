import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, Button } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { useAppDispatch } from '@/store/hooks';
import { setRole } from '@/store/slices/authSlice';

export default function Welcome() {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  const choose = (role: 'student' | 'owner') => {
    dispatch(setRole(role));
    router.push('/signup');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <AppText variant="h1" color="primary">
          HostelSync
        </AppText>
        <AppText variant="body" color="muted" align="center" style={styles.sub}>
          Find a compatible roommate and a safe place to stay.
        </AppText>
      </View>

      <View style={styles.actions}>
        <Button title="I'm a student" size="lg" fullWidth onPress={() => choose('student')} />
        <Button
          title="I'm a property owner"
          size="lg"
          variant="outline"
          fullWidth
          onPress={() => choose('owner')}
        />
        <Button
          title="I already have an account"
          variant="ghost"
          onPress={() => router.push('/login')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sub: {
    marginTop: 12,
  },
  actions: {
    paddingBottom: 32,
    gap: 12,
    marginTop: 12,
  },
});