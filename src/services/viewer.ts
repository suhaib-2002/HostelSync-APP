import type { Gender } from '@/types';
import { mockStudents } from '@/mock';

/**
 * Gender of the signed-in student, used to filter sample data. The real backend
 * must enforce the same-gender rule from the account itself and never trust a
 * value sent by the app.
 */
let viewerGender: Gender = mockStudents[0]?.gender ?? 'female';

export function setViewerGender(gender: Gender): void {
  viewerGender = gender;
}

export function getViewerGender(): Gender {
  return viewerGender;
}
