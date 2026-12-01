import { USE_MOCK } from '../config';
import { apiClient } from '../apiClient';
import { delay } from '../utils';
import { mockStudents } from '@/mock';
import type { StudentProfile, TestAnswer, TestQuestion, TestResult } from '@/types';

export async function getMyStudentProfile(): Promise<StudentProfile> {
  if (USE_MOCK) {
    await delay();
    return mockStudents[0];
  }
  const { data } = await apiClient.get<StudentProfile>('/profile/me');
  return data;
}

export async function getStudentProfile(id: string): Promise<StudentProfile | undefined> {
  if (USE_MOCK) {
    await delay();
    return mockStudents.find((s) => s.id === id);
  }
  const { data } = await apiClient.get<StudentProfile>(`/profile/${id}`);
  return data;
}

export async function updateStudentProfile(
  id: string,
  patch: Partial<StudentProfile>,
): Promise<StudentProfile> {
  if (USE_MOCK) {
    await delay();
    const base = mockStudents.find((s) => s.id === id) ?? mockStudents[0];
    return { ...base, ...patch };
  }
  const { data } = await apiClient.patch<StudentProfile>(`/profile/${id}`, patch);
  return data;
}

export async function uploadStudentId(localUri: string): Promise<{ url: string }> {
  if (USE_MOCK) {
    await delay(400);
    return { url: 'mock://student-id.jpg' };
  }
  const { data } = await apiClient.post<{ url: string }>('/profile/upload-id', { localUri });
  return data;
}

export async function getTestQuestions(): Promise<TestQuestion[]> {
  if (USE_MOCK) {
    await delay();
    return [
      {
        id: 'q1',
        scenario: 'It is 11 PM and your roommate is watching loud videos. You…',
        options: ['Ask them to use headphones', 'Ignore it and try to sleep', 'Leave the room'],
      },
      {
        id: 'q2',
        scenario: 'Your exam is in 3 days and the common area is noisy. You…',
        options: ['Study in the library', 'Study late at night', 'Ask everyone to be quiet'],
      },
    ];
  }
  const { data } = await apiClient.get<TestQuestion[]>('/profile/test-questions');
  return data;
}

export async function submitLifestyleTest(answers: TestAnswer[]): Promise<TestResult> {
  if (USE_MOCK) {
    await delay();
    return { observedStyle: 'quiet', answers };
  }
  const { data } = await apiClient.post<TestResult>('/profile/lifestyle-test', { answers });
  return data;
}