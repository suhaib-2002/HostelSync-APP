import type { Match } from '@/types';
import { mockStudents } from './students';

export const mockMatches: Match[] = [
  {
    id: 'm1',
    student: mockStudents[3],
    score: 88,
    reasons: [
      { label: 'Same area', detail: 'Both in Gulberg' },
      { label: 'Early sleeper', detail: 'Bedtimes within 30 min' },
      { label: 'Very tidy', detail: 'Cleanliness matches' },
    ],
    issues: [{ label: 'Budget differs', detail: 'Rs 2,000 apart' }],
    verified: true,
  },
  {
    id: 'm2',
    student: mockStudents[2],
    score: 74,
    reasons: [
      { label: 'Same area', detail: 'Both in Gulberg' },
      { label: 'Vegetarian', detail: 'Diet matches' },
    ],
    issues: [
      { label: 'Different study style', detail: 'Quiet vs day study' },
      { label: 'Not yet verified' },
    ],
    verified: false,
  },
  {
    id: 'm3',
    student: mockStudents[1],
    score: 61,
    reasons: [{ label: 'Budget close', detail: 'Within Rs 1,000' }],
    issues: [
      { label: 'Night owl vs early sleeper' },
      { label: 'Group vs quiet study' },
    ],
    verified: true,
  },
];