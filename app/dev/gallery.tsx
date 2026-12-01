import { useState, type ReactNode } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppText,
  Button,
  Card,
  Chip,
  Avatar,
  Input,
  PasswordInput,
  OTPInput,
  ListItem,
  ScreenHeader,
  StatusPill,
  StepProgress,
  SegmentedControl,
  ToggleRow,
  RangeSlider,
  Skeleton,
  SkeletonList,
  EmptyState,
  StatusTimeline,
  DocumentUploadCard,
  FilterSection,
} from '@/components/ui';
import { ScoreBadge, VerifiedBadge, MatchCard } from '@/components/matching';
import { RoomCard, ComboRoomCard } from '@/components/rooms';
import { ChatBubble, PollCard } from '@/components/chat';
import { BedTile } from '@/components/owner';
import { SOSShieldButton, SOSBanner, SOSButton } from '@/components/safety';
import { useTheme } from '@/hooks/use-theme';

const buttonVariants = ['primary', 'secondary', 'outline', 'ghost', 'danger', 'accent'] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  const theme = useTheme();
  return (
    <View style={styles.section}>
      <AppText variant="h3" style={{ marginBottom: theme.spacing.md }}>
        {title}
      </AppText>
      <View style={{ gap: theme.spacing.md }}>{children}</View>
    </View>
  );
}

function DemoToggle() {
  const [on, setOn] = useState(true);
  return <ToggleRow label="Verified students only" description="Hide unverified profiles" value={on} onChange={setOn} />;
}

function DemoSegmented() {
  const [v, setV] = useState<'rooms' | 'combo'>('rooms');
  return (
    <SegmentedControl
      value={v}
      onChange={(next) => setV(next as 'rooms' | 'combo')}
      options={[
        { label: 'Rooms only', value: 'rooms' },
        { label: 'Rooms + roommates', value: 'combo' },
      ]}
    />
  );
}

function DemoSlider() {
  const [v, setV] = useState(15000);
  return (
    <RangeSlider
      label="Max rent per bed"
      min={5000}
      max={40000}
      step={500}
      value={v}
      onChange={setV}
      formatValue={(n) => `Rs ${n.toLocaleString()}`}
    />
  );
}

function DemoOTP() {
  const [code, setCode] = useState('');
  return (
    <View>
      <OTPInput value={code} onChange={setCode} autoFocus={false} />
      <AppText variant="caption" color="muted" style={styles.mt8}>
        Entered: {code || '—'}
      </AppText>
    </View>
  );
}

function DemoPoll() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <PollCard
      question="What quiet hours work for you?"
      options={[
        { id: 'a', label: '10 PM – 7 AM', votes: 3 },
        { id: 'b', label: '11 PM – 6 AM', votes: 1 },
        { id: 'c', label: 'Flexible', votes: 2 },
      ]}
      selectedId={selected}
      onOptionPress={(id) => setSelected(id)}
      onViewResults={() => {}}
    />
  );
}

function DemoSOS() {
  const [active, setActive] = useState(false);
  return (
    <View style={{ gap: 12 }}>
      <SOSButton onTriggered={() => setActive(true)} />
      {active ? (
        <SOSBanner
          onSafePress={() => setActive(false)}
          message="Demo banner — tap I am safe to clear."
        />
      ) : (
        <AppText variant="caption" color="muted">
          Hold the button for 3s to preview the active banner.
        </AppText>
      )}
    </View>
  );
}

function DemoDocument() {
  const [uploaded, setUploaded] = useState(false);
  return (
    <DocumentUploadCard
      label="Student ID card"
      description="Front and back, clear photo"
      required
      uploaded={uploaded}
      fileName={uploaded ? 'student-id.jpg' : undefined}
      onPress={() => setUploaded((v) => !v)}
    />
  );
}

export default function ComponentGallery() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Component Gallery" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Section title="Buttons">
          <View style={styles.wrap}>
            {buttonVariants.map((v) => (
              <Button key={v} title={v} variant={v} />
            ))}
          </View>
          <Button title="Loading" loading />
          <Button title="Disabled" disabled />
        </Section>

        <Section title="Typography">
          <AppText variant="h1">Heading 1</AppText>
          <AppText variant="h2">Heading 2</AppText>
          <AppText variant="h3">Heading 3</AppText>
          <AppText variant="body">Body text</AppText>
          <AppText variant="bodySm" color="muted">
            Small muted body
          </AppText>
          <AppText variant="label">Label</AppText>
          <AppText variant="caption" color="muted">
            Caption text
          </AppText>
        </Section>

        <Section title="Chips & Pills">
          <View style={styles.wrap}>
            <Chip label="Selected" selected />
            <Chip label="Wi-Fi" />
            <Chip label="AC" variant="soft" />
            <Chip label="Generator" variant="solid" />
          </View>
          <View style={styles.wrap}>
            <StatusPill label="Verified" tone="success" icon="checkmark-circle" />
            <StatusPill label="Pending" tone="warning" />
            <StatusPill label="New" tone="info" />
            <StatusPill label="Closed" tone="neutral" />
          </View>
        </Section>

        <Section title="Badges & Avatars">
          <View style={styles.wrap}>
            <ScoreBadge score={92} size="lg" />
            <ScoreBadge score={74} />
            <ScoreBadge score={48} />
            <VerifiedBadge />
            <VerifiedBadge tone="primary" />
          </View>
          <View style={styles.wrap}>
            <Avatar name="Ayesha Khan" sizePreset="lg" verified />
            <Avatar name="Bilal Ahmed" />
            <Avatar name="Sara Ali" showOnline />
          </View>
        </Section>

        <Section title="Inputs">
          <Input label="City" placeholder="e.g. Lahore" />
          <Input label="Email" placeholder="you@example.com" error="Invalid email" />
          <PasswordInput label="Password" placeholder="••••••••" />
          <DemoOTP />
        </Section>

        <Section title="Selection controls">
          <DemoSegmented />
          <StepProgress current={2} total={4} />
          <DemoToggle />
          <DemoSlider />
        </Section>

        <Section title="Cards & lists">
          <ListItem
            title="Safety hub"
            description="SOS, contacts and privacy"
            iconName="shield-checkmark-outline"
            chevron
            onPress={() => {}}
          />
          <ListItem
            title="Delete account"
            description="Permanently remove your data"
            iconName="trash-outline"
            danger
            onPress={() => {}}
          />
          <Card>
            <AppText variant="body">Plain card content</AppText>
          </Card>
        </Section>

        <Section title="Match card">
          <MatchCard
            name="Ayesha Khan"
            age={21}
            score={88}
            verified
            headline="Computer Science · 2nd year"
            area="Gulberg, Lahore"
            tags={['Early sleeper', 'Very tidy', 'Non-smoker']}
            onPress={() => {}}
          />
        </Section>

        <Section title="Room cards">
          <RoomCard
            title="Co-living hostel"
            area="Gulberg"
            city="Lahore"
            price="Rs 12,000"
            priceSuffix="/ bed"
            bedsAvailable={2}
            totalBeds={8}
            distanceKm={2}
            verified
            facilities={['Wi-Fi', 'Generator', 'Laundry']}
            onPress={() => {}}
          />
          <ComboRoomCard
            title="Shared flat near campus"
            area="Johar Town"
            city="Lahore"
            price="Rs 15,000"
            priceSuffix="/ bed"
            bedsAvailable={3}
            totalBeds={4}
            roommateCount={3}
            bestScore={84}
            onPress={() => {}}
          />
        </Section>

        <Section title="Chat">
          <ChatBubble text="Hey! Are you still looking for a room?" />
          <ChatBubble text="Yes, is the Gulberg one available?" own timestamp="10:24" status="read" />
          <ChatBubble text="It is — 2 beds left." timestamp="10:25" status="delivered" />
          <DemoPoll />
        </Section>

        <Section title="Owner — bed tiles">
          <BedTile label="Bed 1" status="available" price="Rs 12,000 / month" />
          <BedTile label="Bed 2" status="occupied" occupantName="Hassan Raza" />
          <BedTile label="Bed 3" status="requested" />
          <BedTile label="Bed 4" status="maintenance" />
        </Section>

        <Section title="Forms">
          <FilterSection title="Budget" description="Per bed, per month" actionLabel="Reset" onAction={() => {}} collapsible defaultExpanded>
            <DemoSlider />
          </FilterSection>
          <DemoDocument />
          <StatusTimeline
            steps={[
              { key: '1', label: 'Submitted', description: 'Documents uploaded', status: 'done' },
              { key: '2', label: 'Under review', description: 'Usually 1–2 working days', status: 'current' },
              { key: '3', label: 'Approved', status: 'pending' },
            ]}
          />
        </Section>

        <Section title="SOS">
          <View style={styles.wrap}>
            <AppText variant="bodySm" color="muted">
              Shield button:
            </AppText>
            <SOSShieldButton onPress={() => {}} />
          </View>
          <DemoSOS />
        </Section>

        <Section title="States">
          <View style={{ gap: 12 }}>
            <Skeleton width="100%" height={20} />
            <SkeletonList count={2} />
          </View>
          <EmptyState
            icon="file-tray-outline"
            title="No matches yet"
            message="Complete your profile to see compatible roommates."
            actionLabel="Complete profile"
            onAction={() => {}}
          />
          <EmptyState
            variant="error"
            icon="cloud-offline-outline"
            title="Something went wrong"
            message="Check your connection and try again."
            actionLabel="Retry"
            onAction={() => {}}
          />
        </Section>

        <View style={styles.footerSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 48,
  },
  section: {
    marginTop: 24,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  mt8: {
    marginTop: 8,
  },
  footerSpacer: {
    height: 24,
  },
});