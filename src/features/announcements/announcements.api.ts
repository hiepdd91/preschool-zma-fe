import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { Announcement } from './announcements.types';

export const fetchAnnouncements = () => api.get<Announcement[]>(ENDPOINTS.ANNOUNCEMENTS);
export const fetchAnnouncement = (id: number) => api.get<Announcement>(ENDPOINTS.ANNOUNCEMENT(id));
