import type { Agreement, Chore, Expense, SwapRequest, RematchResult } from '@/types';

export const mockAgreement: Agreement = {
  id: 'ag1',
  title: 'Roommate Agreement',
  status: 'pending_signature',
  terms: [
    'Quiet hours are 10 PM – 7 AM.',
    'Guests allowed with 24h notice.',
    'Rent and utilities split equally each month.',
    'Shared chores rotate weekly.',
  ],
  signedBy: ['s1'],
  createdAt: '2026-11-09T12:00:00.000Z',
};

export const mockChores: Chore[] = [
  {
    id: 'ch1',
    title: 'Clean kitchen',
    assigneeId: 's1',
    frequency: 'weekly',
    done: false,
    dueDate: '2026-11-20T00:00:00.000Z',
  },
  {
    id: 'ch2',
    title: 'Take out trash',
    assigneeId: 's2',
    frequency: 'weekly',
    done: true,
  },
  {
    id: 'ch3',
    title: 'Vacuum common area',
    assigneeId: 's2',
    frequency: 'weekly',
    done: false,
  },
];

export const mockExpenses: Expense[] = [
  {
    id: 'e1',
    title: 'Wi-Fi bill',
    amount: 3000,
    category: 'internet',
    paidBy: 's1',
    splitBetween: ['s1', 's2'],
    createdAt: '2026-11-05T12:00:00.000Z',
    note: 'Monthly',
  },
  {
    id: 'e2',
    title: 'Groceries',
    amount: 4500,
    category: 'groceries',
    paidBy: 's2',
    splitBetween: ['s1', 's2'],
    createdAt: '2026-11-08T18:30:00.000Z',
  },
];

export const mockSwapRequests: SwapRequest[] = [
  {
    id: 'sw1',
    fromUserId: 's1',
    reason: 'Looking for a place closer to campus',
    status: 'open',
    preferredArea: 'Gulberg',
    createdAt: '2026-11-10T11:00:00.000Z',
  },
];

export const mockRematchResults: RematchResult[] = [
  { id: 'rr1', studentId: 's1', newMatchId: 'm2', score: 74, status: 'done' },
];