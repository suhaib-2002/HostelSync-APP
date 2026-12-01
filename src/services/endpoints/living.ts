import { USE_MOCK } from '../config';
import { apiClient } from '../apiClient';
import { delay } from '../utils';
import {
  mockAgreement,
  mockChores,
  mockExpenses,
  mockSwapRequests,
  mockRematchResults,
} from '@/mock';
import type {
  Agreement,
  Chore,
  Expense,
  SwapRequest,
  RematchResult,
  BillCategory,
  ChoreFrequency,
} from '@/types';

export interface LivingHub {
  agreement: Agreement;
  chores: Chore[];
  balance: number;
}

export interface ChoreInput {
  title: string;
  assigneeId?: string;
  frequency: ChoreFrequency;
  dueDate?: string;
}

export interface ExpenseInput {
  title: string;
  amount: number;
  category: BillCategory;
  paidBy: string;
  splitBetween: string[];
  note?: string;
}

export interface MonthlySummary {
  month: string;
  total: number;
  byCategory: Partial<Record<BillCategory, number>>;
}

export interface SwapInput {
  reason: string;
  preferredArea?: string;
}

export async function getLivingHub(): Promise<LivingHub> {
  if (USE_MOCK) {
    await delay();
    return { agreement: mockAgreement, chores: mockChores, balance: 750 };
  }
  const { data } = await apiClient.get<LivingHub>('/living/hub');
  return data;
}

export async function confirmMoveIn(): Promise<{ confirmed: boolean }> {
  if (USE_MOCK) {
    await delay();
    return { confirmed: true };
  }
  const { data } = await apiClient.post<{ confirmed: boolean }>('/living/confirm-move-in');
  return data;
}

export async function getAgreement(): Promise<Agreement> {
  if (USE_MOCK) {
    await delay();
    return mockAgreement;
  }
  const { data } = await apiClient.get<Agreement>('/living/agreement');
  return data;
}

export async function signAgreement(): Promise<Agreement> {
  if (USE_MOCK) {
    await delay();
    return { ...mockAgreement, status: 'signed' };
  }
  const { data } = await apiClient.post<Agreement>('/living/agreement/sign');
  return data;
}

export async function getChores(): Promise<Chore[]> {
  if (USE_MOCK) {
    await delay();
    return mockChores;
  }
  const { data } = await apiClient.get<Chore[]>('/living/chores');
  return data;
}

export async function addChore(input: ChoreInput): Promise<Chore> {
  if (USE_MOCK) {
    await delay();
    return {
      id: `ch-${Date.now()}`,
      title: input.title,
      assigneeId: input.assigneeId,
      frequency: input.frequency,
      done: false,
      dueDate: input.dueDate,
    };
  }
  const { data } = await apiClient.post<Chore>('/living/chores', input);
  return data;
}

export async function toggleChore(id: string, done: boolean): Promise<Chore> {
  if (USE_MOCK) {
    await delay();
    const base = mockChores.find((c) => c.id === id);
    return {
      id,
      title: base?.title ?? '',
      assigneeId: base?.assigneeId,
      frequency: base?.frequency ?? 'once',
      done,
      dueDate: base?.dueDate,
    };
  }
  const { data } = await apiClient.patch<Chore>(`/living/chores/${id}`, { done });
  return data;
}

export async function getExpenses(): Promise<Expense[]> {
  if (USE_MOCK) {
    await delay();
    return mockExpenses;
  }
  const { data } = await apiClient.get<Expense[]>('/living/expenses');
  return data;
}

export async function addExpense(input: ExpenseInput): Promise<Expense> {
  if (USE_MOCK) {
    await delay();
    return {
      id: `e-${Date.now()}`,
      title: input.title,
      amount: input.amount,
      category: input.category,
      paidBy: input.paidBy,
      splitBetween: input.splitBetween,
      createdAt: new Date().toISOString(),
      note: input.note,
    };
  }
  const { data } = await apiClient.post<Expense>('/living/expenses', input);
  return data;
}

export async function settleUp(expenseId: string): Promise<{ settled: boolean }> {
  if (USE_MOCK) {
    await delay();
    return { settled: true };
  }
  const { data } = await apiClient.post<{ settled: boolean }>(
    `/living/expenses/${expenseId}/settle`,
  );
  return data;
}

export async function getMonthlySummary(): Promise<MonthlySummary> {
  if (USE_MOCK) {
    await delay();
    return { month: '2026-11', total: 7500, byCategory: { internet: 3000, groceries: 4500 } };
  }
  const { data } = await apiClient.get<MonthlySummary>('/living/bills/summary');
  return data;
}

export async function getSwapRequests(): Promise<SwapRequest[]> {
  if (USE_MOCK) {
    await delay();
    return mockSwapRequests;
  }
  const { data } = await apiClient.get<SwapRequest[]>('/living/swaps');
  return data;
}

export async function createSwap(input: SwapInput): Promise<SwapRequest> {
  if (USE_MOCK) {
    await delay();
    return {
      id: `sw-${Date.now()}`,
      fromUserId: 's1',
      reason: input.reason,
      status: 'open',
      preferredArea: input.preferredArea,
      createdAt: new Date().toISOString(),
    };
  }
  const { data } = await apiClient.post<SwapRequest>('/living/swaps', input);
  return data;
}

export async function getRematchResults(): Promise<RematchResult[]> {
  if (USE_MOCK) {
    await delay();
    return mockRematchResults;
  }
  const { data } = await apiClient.get<RematchResult[]>('/living/rematch');
  return data;
}