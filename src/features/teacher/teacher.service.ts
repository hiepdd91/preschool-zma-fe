import { USE_MOCK, delay } from '@/lib/mock';
import {
  fetchClassAttendances,
  fetchClassComments,
  fetchClasses,
  fetchSentAnnouncements,
  fetchTeacherLeaveRequests,
  postAnnouncement,
  putClassAttendances,
  putClassComments,
  putLeaveReview,
} from './teacher.api';
import {
  classAttendancesMock,
  classesMock,
  savedAttendances,
  savedComments,
  sentAnnouncementsMock,
  teacherLeaveRequestsMock,
} from './teacher.mock';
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

export const getClasses = async (): Promise<TeacherClass[]> => {
  if (USE_MOCK) return delay(classesMock);
  const { data } = await fetchClasses();
  return data.map((c) => ({
    ...c,
    children: c.children.map((child) => ({
      ...child,
      gender: child.gender ?? 'male',
      guardianName: child.guardianName ?? '',
      guardianPhone: child.guardianPhone ?? '',
    })),
  }));
};

export const getClassAttendances = async (
  classId: number,
  date: string
): Promise<ClassAttendanceSheet> => {
  if (USE_MOCK) return delay(classAttendancesMock(classId, date));
  const { data } = await fetchClassAttendances(classId, date);
  return data;
};

export const saveClassAttendances = async (
  classId: number,
  date: string,
  items: ClassAttendance[]
): Promise<void> => {
  if (USE_MOCK) {
    savedAttendances.set(`${classId}:${date}`, { recordedAt: new Date().toISOString(), items });
    return delay(undefined, 500);
  }
  await putClassAttendances(classId, date, items);
};

export const getClassComments = async (classId: number, date: string): Promise<ClassComment[]> => {
  if (USE_MOCK) return delay(savedComments.get(`${classId}:${date}`) ?? []);
  const { data } = await fetchClassComments(classId, date);
  return data;
};

export const saveClassComments = async (
  classId: number,
  date: string,
  items: ClassComment[]
): Promise<void> => {
  if (USE_MOCK) {
    savedComments.set(`${classId}:${date}`, items);
    return delay(undefined, 500);
  }
  await putClassComments(classId, date, items);
};

export const getTeacherLeaveRequests = async (): Promise<TeacherLeaveRequest[]> => {
  if (USE_MOCK) return delay(teacherLeaveRequestsMock.map((r) => ({ ...r })));
  const { data } = await fetchTeacherLeaveRequests();
  return data;
};

export const reviewLeaveRequest = async (
  id: number,
  body: LeaveReview
): Promise<TeacherLeaveRequest> => {
  if (USE_MOCK) {
    const found = teacherLeaveRequestsMock.find((r) => r.id === id);
    if (!found) throw new Error('Không tìm thấy đơn');
    Object.assign(found, {
      status: body.status,
      reviewNote: body.note || null,
      reviewerName: 'Cô Lan',
    });
    return delay({ ...found }, 400);
  }
  const { data } = await putLeaveReview(id, body);
  return data;
};

export const getSentAnnouncements = async (): Promise<SentAnnouncement[]> => {
  if (USE_MOCK) return delay(sentAnnouncementsMock.map((a) => ({ ...a })));
  const { data } = await fetchSentAnnouncements();
  return data;
};

export const sendAnnouncement = async (body: NewAnnouncement): Promise<SentAnnouncement> => {
  if (USE_MOCK) {
    const cls = classesMock.find((c) => c.id === body.classId);
    const kids = body.childIds?.length ?? cls?.children.length ?? 0;
    const created: SentAnnouncement = {
      id: Math.max(0, ...sentAnnouncementsMock.map((a) => a.id)) + 1,
      title: body.title,
      content: body.content,
      scopeLabel: body.childIds ? `${body.childIds.length} bé` : (cls?.name ?? ''),
      sentAt: new Date().toISOString(),
      readCount: 0,
      recipientCount: kids * 2,
    };
    sentAnnouncementsMock.unshift(created);
    return delay(created, 600);
  }
  const { data } = await postAnnouncement(body);
  return data;
};
