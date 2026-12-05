import type { AttendanceStatus } from './attendance.types';

export const ATTENDANCE_LABELS: Record<AttendanceStatus, string> = {
  present: 'Có mặt',
  excused: 'Nghỉ có phép',
  absent: 'Nghỉ không phép',
};

export const ATTENDANCE_COLORS: Record<AttendanceStatus, string> = {
  present: 'bg-success',
  excused: 'bg-warning',
  absent: 'bg-danger',
};
