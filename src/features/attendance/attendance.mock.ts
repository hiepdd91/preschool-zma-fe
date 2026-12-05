import { isWeekend, toISODate, today } from '@/lib/date';
import type { Attendance, AttendanceStatus } from './attendance.types';

// Sinh dữ liệu ổn định theo ngày để mỗi lần mở đều giống nhau.
export const attendancesMock = (childId: number, month: string): Attendance[] => {
  const [y, m] = month.split('-').map(Number);
  const last = new Date(y, m, 0).getDate();
  const end = today();
  const result: Attendance[] = [];
  for (let d = 1; d <= last; d++) {
    const date = new Date(y, m - 1, d);
    if (date > end || isWeekend(date)) continue;
    const seed = (d * 7 + m * 3 + childId * 11) % 23;
    const status: AttendanceStatus = seed === 0 ? 'absent' : seed < 3 ? 'excused' : 'present';
    result.push({ date: toISODate(date), status });
  }
  return result;
};
