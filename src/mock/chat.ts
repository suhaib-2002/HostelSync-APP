import type { Conversation } from '@/types';

export const mockConversations: Conversation[] = [
  {
    id: 'c1',
    participantIds: ['s1', 'o1'],
    participantName: 'Hassan Raza',
    lastMessage: 'It is — 2 beds left.',
    updatedAt: '2026-11-10T10:25:00.000Z',
    unreadCount: 0,
    messages: [
      {
        id: 'msg1',
        conversationId: 'c1',
        senderId: 's1',
        text: 'Hi, is the Gulberg 3-bed room available?',
        createdAt: '2026-11-10T10:24:00.000Z',
        status: 'read',
      },
      {
        id: 'msg2',
        conversationId: 'c1',
        senderId: 'o1',
        text: 'Yes, it is — 2 beds left this month.',
        createdAt: '2026-11-10T10:25:00.000Z',
        status: 'delivered',
      },
    ],
    polls: [
      {
        id: 'p1',
        conversationId: 'c1',
        question: 'What quiet hours work for you?',
        options: [
          { id: 'po1', label: '10 PM – 7 AM', votes: 3 },
          { id: 'po2', label: '11 PM – 6 AM', votes: 1 },
        ],
        status: 'open',
        createdAt: '2026-11-10T10:26:00.000Z',
      },
    ],
  },
  {
    id: 'c2',
    participantIds: ['s1', 's2'],
    participantName: 'Bilal Ahmed',
    lastMessage: 'Want to share a flat near campus?',
    updatedAt: '2026-11-11T09:10:00.000Z',
    unreadCount: 2,
    messages: [
      {
        id: 'msg3',
        conversationId: 'c2',
        senderId: 's2',
        text: 'Want to share a flat near campus?',
        createdAt: '2026-11-11T09:10:00.000Z',
        status: 'sent',
      },
    ],
    polls: [],
  },
];