import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Input, Chip, ChipGroup, AppText, Button, useToast } from '@/components/ui';
import {
  FACILITY_OPTIONS,
  GUEST_POLICY_OPTIONS,
  HOSTEL_TYPE_OPTIONS,
  ROOM_TYPE_OPTIONS,
} from '@/constants/options';
import { useAppDispatch } from '@/store/hooks';
import { saveOwnerListing } from '@/store/slices/ownerSlice';
import type { Room, HostelType, RoomType, GuestPolicy, Facility } from '@/types';

export interface ListingFormProps {
  heading: string;
  initial?: Room;
}

/** Shared add/edit listing form (owner). Collects everything the filters need. */
export function ListingForm({ heading, initial }: ListingFormProps) {
  const dispatch = useAppDispatch();
  const toast = useToast();

  const [title, setTitle] = useState(initial?.title ?? '');
  const [hostelType, setHostelType] = useState<HostelType>(initial?.hostelType ?? 'girls');
  const [roomType, setRoomType] = useState<RoomType>(initial?.roomType ?? 'twoBed');
  const [city, setCity] = useState(initial?.city ?? '');
  const [area, setArea] = useState(initial?.area ?? '');
  const [distance, setDistance] = useState(initial?.distanceKm ? String(initial.distanceKm) : '');
  const [rent, setRent] = useState(initial ? String(initial.rentPerBed) : '');
  const [totalBeds, setTotalBeds] = useState(initial ? String(initial.totalBeds) : '1');
  const [facilities, setFacilities] = useState<Facility[]>(initial?.facilities ?? []);
  const [curfew, setCurfew] = useState(initial?.curfew ?? '');
  const [guestPolicy, setGuestPolicy] = useState<GuestPolicy>(initial?.guestPolicy ?? 'allowed');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [saving, setSaving] = useState(false);

  const toggleFacility = (value: Facility) =>
    setFacilities((prev) =>
      prev.includes(value) ? prev.filter((f) => f !== value) : [...prev, value],
    );

  const save = async () => {
    if (!title.trim() || !city.trim() || !rent.trim() || !totalBeds.trim()) {
      toast.showToast('Fill in title, city, rent and beds', 'error');
      return;
    }
    setSaving(true);
    try {
      const room = await dispatch(
        saveOwnerListing({
          title: title.trim(),
          hostelType,
          roomType,
          city: city.trim(),
          area: area.trim(),
          rentPerBed: Number(rent),
          totalBeds: Number(totalBeds) || 1,
          facilities,
          curfew: curfew.trim() || undefined,
          guestPolicy,
          description: description.trim() || undefined,
        }),
      ).unwrap();
      toast.showToast('Listing saved', 'success');
      router.replace(`/owner/listing/${room.id}/beds`);
    } catch (error) {
      toast.showToast(error instanceof Error ? error.message : 'Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title={heading}
      onBack={() => router.back()}
      footer={
        <Button title="Save listing" size="lg" fullWidth loading={saving} onPress={save} />
      }
    >
      <Input label="Listing title" placeholder="e.g. Palm Court — 3-bed room" value={title} onChangeText={setTitle} />

      <View style={styles.field}>
        <AppText variant="label" style={styles.label}>
          Hostel type
        </AppText>
        <ChipGroup options={HOSTEL_TYPE_OPTIONS} value={hostelType} onChange={setHostelType} />
      </View>

      <View style={styles.field}>
        <AppText variant="label" style={styles.label}>
          Room type
        </AppText>
        <ChipGroup options={ROOM_TYPE_OPTIONS} value={roomType} onChange={setRoomType} />
      </View>

      <Input label="City" value={city} onChangeText={setCity} />
      <Input label="Area" value={area} onChangeText={setArea} />
      <Input
        label="Distance from university (km)"
        keyboardType="number-pad"
        value={distance}
        onChangeText={setDistance}
      />
      <Input label="Rent per bed" keyboardType="number-pad" value={rent} onChangeText={setRent} />
      <Input label="Total beds" keyboardType="number-pad" value={totalBeds} onChangeText={setTotalBeds} />

      <View style={styles.field}>
        <AppText variant="label" style={styles.label}>
          Facilities
        </AppText>
        <View style={styles.wrap}>
          {FACILITY_OPTIONS.map((option) => (
            <Chip
              key={option.value}
              label={option.label}
              selected={facilities.includes(option.value)}
              onPress={() => toggleFacility(option.value)}
            />
          ))}
        </View>
      </View>

      <Input label="Curfew" placeholder="e.g. 22:30" value={curfew} onChangeText={setCurfew} />

      <View style={styles.field}>
        <AppText variant="label" style={styles.label}>
          Guests
        </AppText>
        <ChipGroup options={GUEST_POLICY_OPTIONS} value={guestPolicy} onChange={setGuestPolicy} />
      </View>

      <Input
        label="Description"
        placeholder="Describe the room and rules"
        value={description}
        onChangeText={setDescription}
        multiline
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  field: { marginTop: 4 },
  label: { marginBottom: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});