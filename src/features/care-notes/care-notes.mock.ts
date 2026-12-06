import { addDays, toISODate, today } from '@/lib/date';
import type { CareNote } from './care-notes.types';

const day = (offset: number): string => toISODate(addDays(today(), offset));

const note = (n: Partial<CareNote> & Pick<CareNote, 'id' | 'childId' | 'content'>): CareNote => ({
  childName: 'Trần Minh An',
  className: 'Lớp Mầm 2',
  guardianName: 'Nguyễn Thu Hà',
  date: day(0),
  medicineName: null,
  dosage: null,
  giveAt: null,
  status: 'pending',
  doneByName: null,
  doneAt: null,
  teacherNote: null,
  createdAt: new Date().toISOString(),
  ...n,
});

// Dùng chung cho cả màn phụ huynh và giáo viên để thử luồng gửi rồi xác nhận khi chạy dữ liệu mẫu.
export const careNotesMock: CareNote[] = [
  note({
    id: 4,
    childId: 1,
    content: 'Bé đang ho, cô cho bé uống siro sau bữa trưa giúp em ạ.',
    medicineName: 'Siro ho Prospan',
    dosage: '5ml',
    giveAt: '11:30',
  }),
  note({
    id: 3,
    childId: 105,
    childName: 'Vũ Minh Khang',
    guardianName: 'Vũ Văn Toàn',
    content: 'Cô nhỏ mắt cho bé 2 lần, sáng và chiều.',
    medicineName: 'Nước muối sinh lý',
    dosage: '2 giọt mỗi bên',
    giveAt: '09:00',
  }),
  note({
    id: 2,
    childId: 103,
    childName: 'Nguyễn Đức Duy',
    guardianName: 'Nguyễn Văn Đức',
    content: 'Hôm nay ông nội đón bé lúc 16h.',
  }),
  note({
    id: 1,
    childId: 1,
    date: day(-2),
    content: 'Cô cho bé mặc thêm áo khi ngủ trưa.',
    status: 'done',
    doneByName: 'Cô Lan',
    doneAt: new Date(addDays(today(), -2).getTime() + 12.5 * 3600000).toISOString(),
    teacherNote: 'Bé ngủ ngoan ạ.',
    createdAt: addDays(today(), -2).toISOString(),
  }),
];
