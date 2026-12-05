import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { DailyComment } from './comments.types';

export const fetchComments = (childId: number, from: string, to: string) =>
  api.get<DailyComment[]>(ENDPOINTS.COMMENTS(childId), { params: { from, to } });
