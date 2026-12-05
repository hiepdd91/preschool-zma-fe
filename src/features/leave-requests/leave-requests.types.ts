export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export interface LeaveRequest {
  id: number;
  childId: number;
  fromDate: string;
  toDate: string;
  reason: string;
  status: LeaveStatus;
  reviewerName: string | null;
  reviewNote: string | null;
  createdAt: string;
}

export interface NewLeaveRequest {
  fromDate: string;
  toDate: string;
  reason: string;
}
