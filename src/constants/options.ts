import type {
  Gender,
  StudyStyle,
  Cleanliness,
  NoiseTolerance,
  GuestPreference,
  SmokingPreference,
  DietPreference,
  CulturalPractice,
  HostelType,
  RoomType,
  Facility,
  GuestPolicy,
  BedStatus,
  VerificationStatus,
  SleepType,
} from '@/types';

export interface LabeledOption<T extends string> {
  value: T;
  label: string;
}

export const GENDER_OPTIONS: LabeledOption<Gender>[] = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'other', label: 'Other' },
];

export const STUDY_STYLE_OPTIONS: LabeledOption<StudyStyle>[] = [
  { value: 'quiet', label: 'Quiet study' },
  { value: 'group', label: 'Group study' },
  { value: 'night', label: 'Night study' },
  { value: 'day', label: 'Day study' },
];

export const CLEANLINESS_OPTIONS: LabeledOption<Cleanliness>[] = [
  { value: 'veryTidy', label: 'Very tidy' },
  { value: 'moderatelyTidy', label: 'Moderately tidy' },
  { value: 'relaxed', label: 'Relaxed' },
];

export const NOISE_OPTIONS: LabeledOption<NoiseTolerance>[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const GUEST_PREFERENCE_OPTIONS: LabeledOption<GuestPreference>[] = [
  { value: 'none', label: 'No guests' },
  { value: 'occasional', label: 'Occasional' },
  { value: 'frequent', label: 'Frequent' },
];

export const SMOKING_OPTIONS: LabeledOption<SmokingPreference>[] = [
  { value: 'nonSmoker', label: 'Non-smoker' },
  { value: 'smoker', label: 'Smoker' },
  { value: 'noPreference', label: 'No preference' },
];

export const DIET_OPTIONS: LabeledOption<DietPreference>[] = [
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'nonVegetarian', label: 'Non-vegetarian' },
  { value: 'noPreference', label: 'No preference' },
];

export const CULTURAL_OPTIONS: LabeledOption<CulturalPractice>[] = [
  { value: 'prayer', label: 'Prayer routine' },
  { value: 'fasting', label: 'Fasting' },
  { value: 'none', label: 'None' },
  { value: 'noPreference', label: 'No preference' },
];

export const HOSTEL_TYPE_OPTIONS: LabeledOption<HostelType>[] = [
  { value: 'girls', label: 'Girls hostel' },
  { value: 'boys', label: 'Boys hostel' },
  { value: 'sharedFlat', label: 'Shared flat' },
];

export const ROOM_TYPE_OPTIONS: LabeledOption<RoomType>[] = [
  { value: 'single', label: 'Single' },
  { value: 'twoBed', label: '2-bed' },
  { value: 'threeBed', label: '3-bed' },
  { value: 'fourPlusBed', label: '4+ bed' },
];

export const FACILITY_OPTIONS: LabeledOption<Facility>[] = [
  { value: 'wifi', label: 'Wi-Fi' },
  { value: 'generator', label: 'Generator or UPS' },
  { value: 'ac', label: 'Air conditioning' },
  { value: 'attachedBathroom', label: 'Attached bathroom' },
  { value: 'meals', label: 'Meals' },
  { value: 'laundry', label: 'Laundry' },
  { value: 'studyArea', label: 'Study area' },
  { value: 'parking', label: 'Parking' },
  { value: 'security', label: 'Security' },
];

export const GUEST_POLICY_OPTIONS: LabeledOption<GuestPolicy>[] = [
  { value: 'allowed', label: 'Allowed' },
  { value: 'withNotice', label: 'With notice' },
  { value: 'notAllowed', label: 'Not allowed' },
];

export const BED_STATUS_OPTIONS: LabeledOption<BedStatus>[] = [
  { value: 'available', label: 'Available' },
  { value: 'occupied', label: 'Occupied' },
  { value: 'requested', label: 'Requested' },
  { value: 'maintenance', label: 'Maintenance' },
];

export const VERIFICATION_STATUS_OPTIONS: LabeledOption<VerificationStatus>[] = [
  { value: 'not_submitted', label: 'Not submitted' },
  { value: 'pending', label: 'Pending review' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

export const SLEEP_OPTIONS: LabeledOption<SleepType>[] = [
  { value: 'early', label: 'Early sleeper' },
  { value: 'owl', label: 'Night owl' },
  { value: 'flexible', label: 'Flexible' },
];

/** Allowed minimum-match-score thresholds (percent). */
export const MIN_SCORE_OPTIONS = [60, 70, 80, 90] as const;

export function labelFor<T extends string>(
  options: LabeledOption<T>[],
  value: T | undefined | null,
): string {
  if (!value) return '';
  return options.find((o) => o.value === value)?.label ?? value;
}