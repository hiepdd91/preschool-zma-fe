import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { Attendance } from './attendance.types';

export const fetchAttendances = (childId: number, month: string) =>
  api.get<Attendance[]>(ENDPOINTS.ATTENDANCES(childId), { params: { month } });
