import { USE_MOCK, delay } from '@/lib/mock';
import { fetchAttendances } from './attendance.api';
import { attendancesMock } from './attendance.mock';
import type { Attendance } from './attendance.types';

export const getAttendances = async (childId: number, month: string): Promise<Attendance[]> => {
  if (USE_MOCK) return delay(attendancesMock(childId, month));
  const { data } = await fetchAttendances(childId, month);
  return data;
};
