import type { AttendanceStatus } from '@/features/attendance/attendance.types';
import type { LeaveRequest, LeaveStatus } from '@/features/leave-requests/leave-requests.types';

export interface ClassChild {
  id: number;
  name: string;
  gender: 'male' | 'female';
  birthday: string;
  guardianName: string;
  guardianPhone: string;
}

export interface TeacherClass {
  id: number;
  name: string;
  children: ClassChild[];
}

export interface ClassAttendance {
  childId: number;
  status: AttendanceStatus;
  /** Có đơn nghỉ đã duyệt cho ngày này. */
  onLeave: boolean;
}

export interface ClassAttendanceSheet {
  /** null khi cô chưa lưu điểm danh ngày này; items lúc đó là gợi ý mặc định. */
  recordedAt: string | null;
  items: ClassAttendance[];
}

export interface ClassComment {
  childId: number;
  content: string;
}

export interface TeacherLeaveRequest extends LeaveRequest {
  childName: string;
  className: string;
  guardianName: string;
}

export interface LeaveReview {
  status: Exclude<LeaveStatus, 'pending'>;
  note: string;
}

export interface SentAnnouncement {
  id: number;
  title: string;
  content: string;
  scopeLabel: string;
  sentAt: string;
  readCount: number;
  recipientCount: number;
}

export interface NewAnnouncement {
  classId: number;
  /** null: cả lớp. */
  childIds: number[] | null;
  title: string;
  content: string;
}
