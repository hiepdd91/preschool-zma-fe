import { USE_MOCK_PARENT, delay } from '@/lib/mock';
import { fetchLeaveRequests, postLeaveRequest } from './leave-requests.api';
import { leaveRequestsMock } from './leave-requests.mock';
import type { LeaveRequest, NewLeaveRequest } from './leave-requests.types';

export const getLeaveRequests = async (childId: number): Promise<LeaveRequest[]> => {
  if (USE_MOCK_PARENT) return delay(leaveRequestsMock.filter((r) => r.childId === childId));
  const { data } = await fetchLeaveRequests(childId);
  return data;
};

export const createLeaveRequest = async (
  childId: number,
  body: NewLeaveRequest
): Promise<LeaveRequest> => {
  if (USE_MOCK_PARENT) {
    const created: LeaveRequest = {
      ...body,
      id: Math.max(0, ...leaveRequestsMock.map((r) => r.id)) + 1,
      childId,
      status: 'pending',
      reviewerName: null,
      reviewNote: null,
      createdAt: new Date().toISOString(),
    };
    leaveRequestsMock.unshift(created);
    return delay(created, 500);
  }
  const { data } = await postLeaveRequest(childId, body);
  return data;
};
