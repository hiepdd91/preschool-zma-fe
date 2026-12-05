import { USE_MOCK_PARENT, delay } from '@/lib/mock';
import { fetchAnnouncement, fetchAnnouncements } from './announcements.api';
import { announcementsMock } from './announcements.mock';
import type { Announcement } from './announcements.types';

export const getAnnouncements = async (): Promise<Announcement[]> => {
  if (USE_MOCK_PARENT) return delay(announcementsMock.map((a) => ({ ...a })));
  const { data } = await fetchAnnouncements();
  return data;
};

// Mở chi tiết là backend đánh dấu đã đọc.
export const getAnnouncement = async (id: number): Promise<Announcement> => {
  if (USE_MOCK_PARENT) {
    const found = announcementsMock.find((a) => a.id === id);
    if (!found) throw new Error('Không tìm thấy thông báo');
    found.readAt ??= new Date().toISOString();
    return delay({ ...found });
  }
  const { data } = await fetchAnnouncement(id);
  return data;
};
