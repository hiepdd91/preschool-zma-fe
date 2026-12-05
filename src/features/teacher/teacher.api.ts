import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type {
  ClassAttendance,
  ClassAttendanceSheet,
  ClassComment,
  LeaveReview,
  NewAnnouncement,
  SentAnnouncement,
  TeacherClass,
  TeacherLeaveRequest,
} from './teacher.types';

export const fetchClasses = () => api.get<TeacherClass[]>(ENDPOINTS.TEACHER_CLASSES);

export const fetchClassAttendances = (classId: number, date: string) =>
  api.get<ClassAttendanceSheet>(ENDPOINTS.TEACHER_ATTENDANCES(classId), { params: { date } });

export const putClassAttendances = (classId: number, date: string, items: ClassAttendance[]) =>
  api.put(ENDPOINTS.TEACHER_ATTENDANCES(classId), { date, items });

export const fetchClassComments = (classId: number, date: string) =>
  api.get<ClassComment[]>(ENDPOINTS.TEACHER_COMMENTS(classId), { params: { date } });

export const putClassComments = (classId: number, date: string, items: ClassComment[]) =>
  api.put(ENDPOINTS.TEACHER_COMMENTS(classId), { date, items });

export const fetchTeacherLeaveRequests = () =>
  api.get<TeacherLeaveRequest[]>(ENDPOINTS.TEACHER_LEAVE_REQUESTS);

export const putLeaveReview = (id: number, body: LeaveReview) =>
  api.put<TeacherLeaveRequest>(ENDPOINTS.TEACHER_LEAVE_REQUEST(id), body);

export const fetchSentAnnouncements = () =>
  api.get<SentAnnouncement[]>(ENDPOINTS.TEACHER_ANNOUNCEMENTS);

export const postAnnouncement = (body: NewAnnouncement) =>
  api.post<SentAnnouncement>(ENDPOINTS.TEACHER_ANNOUNCEMENTS, body);
