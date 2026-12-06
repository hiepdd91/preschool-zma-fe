import type { BadgeTone } from '@/components/StatusBadge';
import type { CareNoteStatus } from './care-notes.types';

export const CARE_NOTE_STATUS: Record<CareNoteStatus, { label: string; tone: BadgeTone }> = {
  pending: { label: 'Cô chưa xác nhận', tone: 'warning' },
  done: { label: 'Cô đã làm', tone: 'success' },
};

export const GIVE_AT_PRESETS = [
  { time: '08:00', label: 'Sau ăn sáng' },
  { time: '11:30', label: 'Sau ăn trưa' },
  { time: '14:30', label: 'Sau ngủ trưa' },
  { time: '15:30', label: 'Sau ăn chiều' },
];

export const CONTENT_PRESETS = [
  'Cô cho bé uống thuốc giúp em ạ.',
  'Bé đang ho, cô cho bé uống nhiều nước ấm.',
  'Cô cho bé mặc thêm áo khi ngủ trưa.',
  'Hôm nay ông bà đón bé.',
];
