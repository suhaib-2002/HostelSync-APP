import type { ID, ISODate, Coordinates } from './common';
import type {
  VerificationStatus,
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
  RequestStatus,
  PollStatus,
  SOSStatus,
  BillCategory,
  ChoreFrequency,
  AgreementStatus,
  SwapStatus,
  SleepType,
  NotificationType,
} from './enums';

/* ----------------------------- Profiles ----------------------------- */

export interface LifestylePreferences {
  bedtime: string;
  wakeTime: string;
  cleanliness: Cleanliness;
  noiseTolerance: NoiseTolerance;
  studyStyle: StudyStyle;
  guests: GuestPreference;
  smoking: SmokingPreference;
  diet: DietPreference;
  culturalPractice: CulturalPractice;
}

export interface DealBreaker {
  id: ID;
  label: string;
  mustMatch: boolean;
}

export interface StudentProfile {
  id: ID;
  fullName: string;
  email: string;
  age?: number;
  gender: Gender;
  avatarUrl?: string;
  phone?: string;
  department: string;
  semester: number;
  city: string;
  hostelArea?: string;
  monthlyBudget: number;
  examDates?: string[];
  bio?: string;
  photoUrl?: string;
  verification: VerificationStatus;
  lifestyle: LifestylePreferences;
  dealBreakers: DealBreaker[];
  verified: boolean;
  searchable: boolean;
}

export interface OwnerProfile {
  id: ID;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  city: string;
  avatarUrl?: string;
  verification: VerificationStatus;
  verified: boolean;
}

/* ----------------------------- Matching ----------------------------- */

export interface MatchReason {
  label: string;
  detail?: string;
}

export interface Match {
  id: ID;
  student: StudentProfile;
  score: number;
  reasons: MatchReason[];
  issues: MatchReason[];
  verified: boolean;
}

export interface MatchFilters {
  department?: string;
  semester?: number;
  sameExamDates?: boolean;
  sleep?: SleepType;
  cleanliness?: Cleanliness;
  studyStyle?: StudyStyle;
  noiseTolerance?: NoiseTolerance;
  guestPreference?: GuestPreference;
  smoking?: SmokingPreference;
  diet?: DietPreference;
  culturalPractice?: CulturalPractice;
  mustMatchOnly?: boolean;
  minScore: number;
  verifiedOnly: boolean;
  budgetMin?: number;
  budgetMax?: number;
  area?: string;
  sameGenderOnly?: boolean;
}

/* ------------------------------- Rooms ------------------------------ */

export interface RoomFilters {
  city?: string;
  area?: string;
  distanceKm?: number;
  rentMin?: number;
  rentMax?: number;
  hostelTypes: HostelType[];
  roomTypes: RoomType[];
  minBeds?: number;
  facilities: Facility[];
  curfew?: string;
  guests?: GuestPolicy;
  verifiedOnly: boolean;
}

export interface Bed {
  id: ID;
  label: string;
  status: BedStatus;
  price?: number;
  occupantName?: string;
}

export interface Room {
  id: ID;
  ownerId: ID;
  title: string;
  hostelType: HostelType;
  roomType: RoomType;
  city: string;
  area: string;
  distanceKm?: number;
  coordinates?: Coordinates;
  rentPerBed: number;
  totalBeds: number;
  availableBeds: number;
  facilities: Facility[];
  curfew?: string;
  guestPolicy: GuestPolicy;
  images: string[];
  verified: boolean;
  description?: string;
  roommateMatch?: { compatibleCount: number; bestScore?: number };
}

/* -------------------------------- Chat ------------------------------ */

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface Message {
  id: ID;
  conversationId: ID;
  senderId: ID;
  text: string;
  createdAt: ISODate;
  status: MessageStatus;
  imageUrl?: string;
}

export interface PollOption {
  id: ID;
  label: string;
  votes: number;
}

export interface Poll {
  id: ID;
  conversationId: ID;
  question: string;
  options: PollOption[];
  status: PollStatus;
  selectedOptionId?: ID;
  createdAt: ISODate;
}

export interface Conversation {
  id: ID;
  participantIds: ID[];
  participantName: string;
  participantAvatarUrl?: string;
  lastMessage?: string;
  updatedAt: ISODate;
  unreadCount: number;
  messages: Message[];
  polls?: Poll[];
}

/* ------------------------------ Requests ---------------------------- */

export interface ConnectRequest {
  id: ID;
  fromUserId: ID;
  toUserId: ID;
  status: RequestStatus;
  message?: string;
  createdAt: ISODate;
}

export interface BedRequest {
  id: ID;
  roomId: ID;
  studentId: ID;
  bedId?: ID;
  status: RequestStatus;
  message?: string;
  createdAt: ISODate;
}

/* ------------------------------- Safety ----------------------------- */

export interface TrustedContact {
  id: ID;
  name: string;
  phone: string;
  relationship?: string;
}

export interface SOSIncident {
  id: ID;
  status: SOSStatus;
  startedAt: ISODate;
  resolvedAt?: ISODate;
  latitude?: number;
  longitude?: number;
  notifiedContactIds: ID[];
}

/* --------------------------- Notifications -------------------------- */

export interface AppNotification {
  id: ID;
  title: string;
  body: string;
  read: boolean;
  createdAt: ISODate;
  type: NotificationType;
}

/* --------------------------- Lifestyle test ------------------------- */

export interface TestQuestion {
  id: ID;
  scenario: string;
  options: string[];
}

export interface TestAnswer {
  questionId: ID;
  optionIndex: number;
  secondsTaken: number;
}

export interface TestResult {
  statedStyle?: StudyStyle;
  observedStyle: StudyStyle;
  answers: TestAnswer[];
}

/* ---------------------------- Living together ----------------------- */

export interface Agreement {
  id: ID;
  title: string;
  status: AgreementStatus;
  terms: string[];
  signedBy: ID[];
  createdAt: ISODate;
}

export interface Chore {
  id: ID;
  title: string;
  assigneeId?: ID;
  frequency: ChoreFrequency;
  done: boolean;
  dueDate?: ISODate;
}

export interface Expense {
  id: ID;
  title: string;
  amount: number;
  category: BillCategory;
  paidBy: ID;
  splitBetween: ID[];
  createdAt: ISODate;
  note?: string;
}

export interface SwapRequest {
  id: ID;
  fromUserId: ID;
  reason: string;
  status: SwapStatus;
  preferredArea?: string;
  createdAt: ISODate;
}

export interface RematchResult {
  id: ID;
  studentId: ID;
  newMatchId?: ID;
  score?: number;
  status: 'pending' | 'done';
}