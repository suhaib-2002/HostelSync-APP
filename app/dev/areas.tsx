import { View, ScrollView, StyleSheet } from 'react-native';
import { router, type Href } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, ListItem } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { useAppDispatch } from '@/store/hooks';
import { setSession, logout, type Role, type AuthState } from '@/store/slices/authSlice';

interface Preset {
  label: string;
  description: string;
  path: string;
  session: Partial<AuthState>;
}

const presets: Preset[] = [
  {
    label: 'Guest (not logged in)',
    description: 'Starts at Welcome / auth',
    path: '/welcome',
    session: { status: 'guest', role: null, profileComplete: false, setupComplete: false },
  },
  {
    label: 'Student — profile incomplete',
    description: 'Starts at student verification',
    path: '/setup/upload-id',
    session: { status: 'authenticated', role: 'student' as Role, profileComplete: false },
  },
  {
    label: 'Student — ready',
    description: 'Starts at student tabs (Matches)',
    path: '/matches',
    session: { status: 'authenticated', role: 'student' as Role, profileComplete: true },
  },
  {
    label: 'Owner — setup incomplete',
    description: 'Starts at owner setup',
    path: '/owner-setup/basics',
    session: { status: 'authenticated', role: 'owner' as Role, setupComplete: false },
  },
  {
    label: 'Owner — ready',
    description: 'Starts at owner dashboard',
    path: '/owner/home',
    session: { status: 'authenticated', role: 'owner' as Role, setupComplete: true },
  },
];

export default function DevAreas() {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  const go = (preset: Preset) => {
    dispatch(setSession(preset.session));
    router.replace(preset.path as Href);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScreenHeader title="Dev — jump to area" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="bodySm" color="muted" style={styles.hint}>
          Set the session, then jump straight to any area. Handy for tapping through the skeleton.
        </AppText>

        <Card padded={false} style={styles.card}>
          {presets.map((preset, i) => (
            <ListItem
              key={preset.label}
              title={preset.label}
              description={preset.description}
              chevron
              containerStyle={i === 0 ? styles.first : undefined}
              onPress={() => go(preset)}
            />
          ))}
        </Card>

        <AppText variant="label" style={styles.sectionTitle}>
          Direct links
        </AppText>
        <Card padded={false}>
          <ListItem title="Living hub" onPress={() => router.push('/living')} chevron />
          <ListItem title="Rooms + roommates" onPress={() => router.push('/find-together')} chevron />
          <ListItem title="Safety hub" onPress={() => router.push('/safety')} chevron />
          <ListItem title="Component gallery" onPress={() => router.push('/dev/gallery')} chevron />
        </Card>

        <View style={styles.logout}>
          <AppText
            variant="label"
            color="danger"
            onPress={() => {
              dispatch(logout());
              router.replace('/welcome');
            }}
          >
            Reset session
          </AppText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  hint: {
    marginBottom: 16,
  },
  card: {
    overflow: 'hidden',
  },
  first: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 12,
  },
  logout: {
    marginTop: 24,
    alignItems: 'center',
  },
});