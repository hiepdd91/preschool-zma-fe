import { addDays, parseISODate, toISODate, today } from '@/lib/date';
import type {
  ClassAttendanceSheet,
  ClassChild,
  ClassComment,
  SentAnnouncement,
  TeacherClass,
  TeacherLeaveRequest,
} from './teacher.types';

const NAMES: [string, 'male' | 'female', string][] = [
  ['Trần Minh An', 'male', 'Nguyễn Thu Hà'],
  ['Lê Gia Bảo', 'male', 'Lê Văn Hùng'],
  ['Phạm Khánh Chi', 'female', 'Đỗ Thị Hoa'],
  ['Nguyễn Đức Duy', 'male', 'Nguyễn Văn Đức'],
  ['Hoàng Bảo Hân', 'female', 'Trần Thị Mai'],
  ['Vũ Minh Khang', 'male', 'Vũ Văn Toàn'],
  ['Đặng Ngọc Linh', 'female', 'Phạm Thị Lan'],
  ['Bùi Gia Huy', 'male', 'Bùi Văn Nam'],
  ['Đỗ Phương Nhi', 'female', 'Hoàng Thị Yến'],
  ['Ngô Quang Minh', 'male', 'Ngô Văn Sơn'],
  ['Dương Thảo My', 'female', 'Dương Thị Hằng'],
  ['Lý Tuấn Kiệt', 'male', 'Lý Văn Long'],
];

const children: ClassChild[] = NAMES.map(([name, gender, guardianName], i) => ({
  id: i === 0 ? 1 : 100 + i,
  name,
  gender,
  birthday: `2021-${String((i % 12) + 1).padStart(2, '0')}-${String(((i * 3) % 27) + 1).padStart(2, '0')}`,
  guardianName,
  guardianPhone: `09${String(12345670 + i * 1111).slice(0, 8)}`,
}));

export const classesMock: TeacherClass[] = [{ id: 1, name: 'Lớp Mầm 2', children }];

const day = (offset: number): string => toISODate(addDays(today(), offset));

export const teacherLeaveRequestsMock: TeacherLeaveRequest[] = [
  {
    id: 3,
    childId: 1,
    childName: 'Trần Minh An',
    className: 'Lớp Mầm 2',
    guardianName: 'Nguyễn Thu Hà',
    fromDate: day(3),
    toDate: day(3),
    reason: 'Bé đi khám răng định kỳ.',
    status: 'pending',
    reviewerName: null,
    reviewNote: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 7,
    childId: 105,
    childName: 'Vũ Minh Khang',
    className: 'Lớp Mầm 2',
    guardianName: 'Vũ Văn Toàn',
    fromDate: day(0),
    toDate: day(1),
    reason: 'Bé bị ho, gia đình cho bé nghỉ để đi khám.',
    status: 'pending',
    reviewerName: null,
    reviewNote: null,
    createdAt: addDays(today(), -1).toISOString(),
  },
  {
    id: 6,
    childId: 108,
    childName: 'Đỗ Phương Nhi',
    className: 'Lớp Mầm 2',
    guardianName: 'Hoàng Thị Yến',
    fromDate: day(0),
    toDate: day(0),
    reason: 'Gia đình về quê ăn cưới.',
    status: 'approved',
    reviewerName: 'Cô Lan',
    reviewNote: null,
    createdAt: addDays(today(), -3).toISOString(),
  },
];

// Điểm danh, nhận xét đã lưu theo ngày (chỉ trong bộ nhớ khi chạy dữ liệu mẫu).
export const savedAttendances = new Map<string, ClassAttendanceSheet>();
export const savedComments = new Map<string, ClassComment[]>();

const onLeave = (childId: number, date: string): boolean =>
  teacherLeaveRequestsMock.some(
    (r) =>
      r.childId === childId &&
      r.status === 'approved' &&
      parseISODate(r.fromDate) <= parseISODate(date) &&
      parseISODate(date) <= parseISODate(r.toDate)
  );

/** Mặc định cả lớp có mặt; bé có đơn nghỉ đã duyệt là nghỉ có phép. */
export const classAttendancesMock = (classId: number, date: string): ClassAttendanceSheet =>
  savedAttendances.get(`${classId}:${date}`) ?? {
    recordedAt: null,
    items: children.map((c) => ({
      childId: c.id,
      status: onLeave(c.id, date) ? 'excused' : 'present',
      onLeave: onLeave(c.id, date),
    })),
  };

export const sentAnnouncementsMock: SentAnnouncement[] = [
  {
    id: 4,
    title: 'Chuẩn bị đồ cho buổi dã ngoại thứ Sáu',
    content: 'Thứ Sáu tuần này lớp Mầm 2 đi dã ngoại tại Công viên Bách Thảo...',
    scopeLabel: 'Lớp Mầm 2',
    sentAt: new Date(addDays(today(), -1).getTime() + 16.25 * 3600000).toISOString(),
    readCount: 15,
    recipientCount: 22,
  },
  {
    id: 2,
    title: 'Bé An được bé ngoan của tuần',
    content: 'Tuần qua bé An rất ngoan...',
    scopeLabel: 'Bé Minh An',
    sentAt: new Date(addDays(today(), -7).getTime() + 17.25 * 3600000).toISOString(),
    readCount: 2,
    recipientCount: 2,
  },
];
