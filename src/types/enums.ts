export type Role = 'student' | 'owner';

export type VerificationStatus = 'not_submitted' | 'pending' | 'approved' | 'rejected';

export type Gender = 'male' | 'female' | 'other';

export type StudyStyle = 'quiet' | 'group' | 'night' | 'day';
export type Cleanliness = 'veryTidy' | 'moderatelyTidy' | 'relaxed';
export type NoiseTolerance = 'low' | 'medium' | 'high';
export type GuestPreference = 'none' | 'occasional' | 'frequent';
export type SmokingPreference = 'smoker' | 'nonSmoker' | 'noPreference';
export type DietPreference = 'vegetarian' | 'nonVegetarian' | 'noPreference';
export type CulturalPractice = 'prayer' | 'fasting' | 'none' | 'noPreference';

export type HostelType = 'girls' | 'boys' | 'sharedFlat';
export type RoomType = 'single' | 'twoBed' | 'threeBed' | 'fourPlusBed';
export type Facility =
  | 'wifi'
  | 'generator'
  | 'ac'
  | 'attachedBathroom'
  | 'meals'
  | 'laundry'
  | 'studyArea'
  | 'parking'
  | 'security';
export type GuestPolicy = 'allowed' | 'notAllowed' | 'withNotice';

export type BedStatus = 'available' | 'occupied' | 'requested' | 'maintenance';

export type RequestStatus = 'pending' | 'accepted' | 'declined' | 'cancelled' | 'expired';

export type PollStatus = 'open' | 'closed';

export type SOSStatus = 'idle' | 'active' | 'resolved';

export type BillCategory = 'rent' | 'utilities' | 'groceries' | 'internet' | 'other';
export type ChoreFrequency = 'daily' | 'weekly' | 'once';
export type AgreementStatus = 'draft' | 'pending_signature' | 'signed';
export type SwapStatus = 'open' | 'matched' | 'closed';

export type SleepType = 'early' | 'owl' | 'flexible';

export type NotificationType = 'match' | 'message' | 'request' | 'system';

export type MatchScoreTier = 'high' | 'mid' | 'low';