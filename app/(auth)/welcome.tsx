import { Text, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';

export default function Welcome() {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.colors.primary }]}>HostelSync</Text>
      <Text style={styles.subtitle}>Build scaffolded successfully</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.background },
  title: { fontSize: 32, fontWeight: '800' },
  subtitle: { marginTop: 8, fontSize: 16, color: theme.colors.textMuted },
});