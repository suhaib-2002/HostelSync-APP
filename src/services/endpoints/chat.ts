import { USE_MOCK } from '../config';
import { apiClient } from '../apiClient';
import { delay } from '../utils';
import { mockConversations } from '@/mock';
import type { Conversation, Message, Poll } from '@/types';

export async function getConversations(): Promise<Conversation[]> {
  if (USE_MOCK) {
    await delay();
    return mockConversations;
  }
  const { data } = await apiClient.get<Conversation[]>('/chat/conversations');
  return data;
}

export async function getConversation(id: string): Promise<Conversation | undefined> {
  if (USE_MOCK) {
    await delay();
    return mockConversations.find((c) => c.id === id);
  }
  const { data } = await apiClient.get<Conversation>(`/chat/conversations/${id}`);
  return data;
}

export async function sendMessage(conversationId: string, text: string): Promise<Message> {
  if (USE_MOCK) {
    await delay(150);
    return {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: 's1',
      text,
      createdAt: new Date().toISOString(),
      status: 'sending',
    };
  }
  const { data } = await apiClient.post<Message>(`/chat/conversations/${conversationId}/messages`, {
    text,
  });
  return data;
}

export async function createPoll(
  conversationId: string,
  question: string,
  options: string[],
): Promise<Poll> {
  if (USE_MOCK) {
    await delay();
    const stamp = Date.now();
    return {
      id: `p-${stamp}`,
      conversationId,
      question,
      options: options.map((label, i) => ({ id: `po-${i}-${stamp}`, label, votes: 0 })),
      status: 'open',
      createdAt: new Date().toISOString(),
    };
  }
  const { data } = await apiClient.post<Poll>(`/chat/conversations/${conversationId}/polls`, {
    question,
    options,
  });
  return data;
}

export async function votePoll(pollId: string, optionId: string): Promise<Poll> {
  if (USE_MOCK) {
    await delay(150);
    const existing = mockConversations
      .flatMap((c) => c.polls ?? [])
      .find((p) => p.id === pollId);
    return {
      id: pollId,
      conversationId: existing?.conversationId ?? 'c1',
      question: existing?.question ?? '',
      options: existing?.options ?? [],
      status: 'open',
      selectedOptionId: optionId,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    };
  }
  const { data } = await apiClient.post<Poll>(`/chat/polls/${pollId}/vote`, { optionId });
  return data;
}