import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, Card, ListItem, Input, Button, EmptyState } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchContacts, addContact, removeContact } from '@/store/slices/safetySlice';
import { useTheme } from '@/hooks/use-theme';

export default function TrustedContacts() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const contacts = useAppSelector((s) => s.safety.contacts);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('');

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const add = async () => {
    if (!name.trim() || !phone.trim()) return;
    await dispatch(
      addContact({
        name: name.trim(),
        phone: phone.trim(),
        relationship: relationship.trim() || undefined,
      }),
    );
    setName('');
    setPhone('');
    setRelationship('');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Trusted contacts" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Card style={styles.form}>
          <Input label="Name" placeholder="e.g. Mom" value={name} onChangeText={setName} />
          <Input
            label="Phone"
            placeholder="+92 3xx xxxxxxx"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
          <Input
            label="Relationship (optional)"
            placeholder="e.g. Parent, roommate"
            value={relationship}
            onChangeText={setRelationship}
          />
          <Button title="Add contact" onPress={add} />
        </Card>

        {contacts.length === 0 ? (
          <EmptyState
            icon="people-outline"
            title="No contacts yet"
            message="Add someone to alert in an emergency."
          />
        ) : (
          contacts.map((contact) => (
            <ListItem
              key={contact.id}
              title={contact.name}
              description={
                contact.relationship
                  ? `${contact.relationship} · ${contact.phone}`
                  : contact.phone
              }
              iconName="call-outline"
              right={
                <Button
                  title="Remove"
                  size="sm"
                  variant="ghost"
                  onPress={() => dispatch(removeContact(contact.id))}
                />
              }
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  form: { gap: 12 },
});