import type { AppNotification } from '@/types';

export const mockNotifications: AppNotification[] = [
  {
    id: 'n1',
    title: 'New match',
    body: 'Ayesha matched with you at 88%.',
    read: false,
    createdAt: '2026-11-10T09:00:00.000Z',
    type: 'match',
  },
  {
    id: 'n2',
    title: 'New message',
    body: 'Hassan Raza sent you a message.',
    read: false,
    createdAt: '2026-11-10T10:25:00.000Z',
    type: 'message',
  },
  {
    id: 'n3',
    title: 'Bed request',
    body: 'Ayesha requested a bed at Palm Court Hostel.',
    read: true,
    createdAt: '2026-11-09T16:00:00.000Z',
    type: 'request',
  },
];