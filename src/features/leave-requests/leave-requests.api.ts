import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { LeaveRequest, NewLeaveRequest } from './leave-requests.types';

export const fetchLeaveRequests = (childId: number) =>
  api.get<LeaveRequest[]>(ENDPOINTS.LEAVE_REQUESTS(childId));

export const postLeaveRequest = (childId: number, body: NewLeaveRequest) =>
  api.post<LeaveRequest>(ENDPOINTS.LEAVE_REQUESTS(childId), body);
