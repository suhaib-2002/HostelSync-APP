import type { TrustedContact, SOSIncident } from '@/types';

export const mockTrustedContacts: TrustedContact[] = [
  { id: 'tc1', name: 'Mom', phone: '+92 300 1234567', relationship: 'Parent' },
  { id: 'tc2', name: 'Sara (roommate)', phone: '+92 321 7654321' },
];

export const mockSosIncident: SOSIncident | null = null;