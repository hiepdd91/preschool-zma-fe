import { addDays, toISODate, today } from '@/lib/date';
import type { LeaveRequest } from './leave-requests.types';

const day = (offset: number): string => toISODate(addDays(today(), offset));

export const leaveRequestsMock: LeaveRequest[] = [
  {
    id: 3,
    childId: 1,
    fromDate: day(3),
    toDate: day(3),
    reason: 'Bé đi khám răng định kỳ.',
    status: 'pending',
    reviewerName: null,
    reviewNote: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    childId: 1,
    fromDate: day(-9),
    toDate: day(-8),
    reason: 'Bé bị sốt, gia đình cho bé nghỉ ở nhà theo dõi.',
    status: 'approved',
    reviewerName: 'Cô Lan',
    reviewNote: 'Chúc bé mau khoẻ ạ.',
    createdAt: addDays(today(), -10).toISOString(),
  },
  {
    id: 1,
    childId: 2,
    fromDate: day(-4),
    toDate: day(-4),
    reason: 'Gia đình về quê.',
    status: 'approved',
    reviewerName: 'Cô Mai',
    reviewNote: null,
    createdAt: addDays(today(), -6).toISOString(),
  },
];
