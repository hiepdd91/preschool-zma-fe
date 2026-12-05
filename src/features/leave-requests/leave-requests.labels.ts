import type { BadgeTone } from '@/components/StatusBadge';
import type { LeaveStatus } from './leave-requests.types';

export const LEAVE_STATUS: Record<LeaveStatus, { label: string; tone: BadgeTone }> = {
  pending: { label: 'Chờ cô xác nhận', tone: 'warning' },
  approved: { label: 'Đã đồng ý', tone: 'success' },
  rejected: { label: 'Không đồng ý', tone: 'danger' },
};
