import { addDays, isWeekend, parseISODate, toISODate } from '@/lib/date';
import type { DailyComment } from './comments.types';

const SAMPLES = [
  'Hôm nay con ăn hết suất, ngủ trưa ngoan. Con hăng hái giơ tay trả lời trong giờ học về các con vật.',
  'Con chơi vui với các bạn ở góc xây dựng. Buổi trưa con ăn hơi chậm, bố mẹ động viên con thêm nhé.',
  'Con thuộc bài thơ "Cô dạy" và đọc rất to, rõ. Con tự xúc cơm và cất bát gọn gàng.',
  'Hôm nay con hơi mệt, ngủ trưa dậy muộn. Cô đã cho con uống thêm nước, bố mẹ theo dõi giúp cô ạ.',
  'Con vẽ bức tranh ông mặt trời rất đẹp và kể cho cả lớp nghe. Con ăn ngon miệng.',
  'Con tham gia đầy đủ giờ thể dục, chạy nhảy rất khoẻ. Con biết nhường đồ chơi cho bạn.',
];

export const commentsMock = (childId: number, from: string, to: string): DailyComment[] => {
  const start = parseISODate(from);
  const result: DailyComment[] = [];
  for (let d = parseISODate(to); d >= start; d = addDays(d, -1)) {
    if (isWeekend(d)) continue;
    const n = d.getDate() + childId;
    if (n % 5 === 4) continue;
    result.push({
      id: Number(`${childId}${toISODate(d).replace(/-/g, '')}`),
      date: toISODate(d),
      content: SAMPLES[n % SAMPLES.length],
      teacherName: childId === 1 ? 'Cô Lan' : 'Cô Mai',
    });
  }
  return result;
};
