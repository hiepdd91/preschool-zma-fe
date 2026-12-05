export type AttendanceStatus = 'present' | 'excused' | 'absent';

export interface Attendance {
  date: string;
  status: AttendanceStatus;
}
