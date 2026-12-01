import { ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScreenHeader,
  AppText,
  Card,
  ListItem,
  SegmentedControl,
  ToggleRow,
  Button,
} from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setEmailUpdates,
  setLanguage,
  setPushEnabled,
  type Language,
} from '@/store/slices/settingsSlice';
import { logout } from '@/store/slices/authSlice';
import { useTheme } from '@/hooks/use-theme';

export default function Settings() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { language, pushEnabled, emailUpdates } = useAppSelector((s) => s.settings);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Settings" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="label" color="muted">
          Language
        </AppText>
        <SegmentedControl
          value={language}
          onChange={(value) => dispatch(setLanguage(value as Language))}
          options={[
            { label: 'English', value: 'en' },
            { label: 'Urdu', value: 'ur' },
          ]}
        />

        <Card padded={false} style={styles.card}>
          <ToggleRow
            label="Push notifications"
            value={pushEnabled}
            onChange={(value) => dispatch(setPushEnabled(value))}
          />
          <ToggleRow
            label="Email updates"
            value={emailUpdates}
            onChange={(value) => dispatch(setEmailUpdates(value))}
          />
        </Card>

        <Card padded={false} style={styles.card}>
          <ListItem
            title="Edit profile"
            iconName="person-outline"
            chevron
            onPress={() => router.push('/profile/edit')}
          />
          <ListItem
            title="Safety"
            iconName="shield-checkmark-outline"
            chevron
            onPress={() => router.push('/safety')}
          />
          <ListItem
            title="Help & about"
            iconName="help-circle-outline"
            chevron
            onPress={() => router.push('/help')}
          />
          <ListItem
            title="Delete account"
            iconName="trash-outline"
            danger
            chevron
            onPress={() => router.push('/settings/delete-account')}
          />
        </Card>

        <Button
          title="Log out"
          variant="outline"
          fullWidth
          onPress={async () => {
            await dispatch(logout());
            router.replace('/welcome');
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  card: { overflow: 'hidden' },
});