import { USE_MOCK, delay } from '@/lib/mock';
import { fetchComments } from './comments.api';
import { commentsMock } from './comments.mock';
import type { DailyComment } from './comments.types';

export const getComments = async (
  childId: number,
  from: string,
  to: string
): Promise<DailyComment[]> => {
  if (USE_MOCK) return delay(commentsMock(childId, from, to));
  const { data } = await fetchComments(childId, from, to);
  return data;
};
