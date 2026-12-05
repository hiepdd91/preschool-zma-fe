import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getClassAttendances,
  getClassComments,
  getClasses,
  getSentAnnouncements,
  getTeacherLeaveRequests,
  reviewLeaveRequest,
  saveClassAttendances,
  saveClassComments,
  sendAnnouncement,
} from './teacher.service';
import type { ClassAttendance, ClassComment, LeaveReview, NewAnnouncement } from './teacher.types';

export const useTeacherClasses = () =>
  useQuery({ queryKey: ['teacher', 'classes'], queryFn: getClasses, staleTime: 5 * 60 * 1000 });

const attendanceKey = (classId: number, date: string) =>
  ['teacher', 'classes', classId, 'attendances', date] as const;

export const useClassAttendances = (classId: number | undefined, date: string) =>
  useQuery({
    queryKey: attendanceKey(classId ?? 0, date),
    queryFn: () => getClassAttendances(classId!, date),
    enabled: !!classId,
  });

export const useSaveClassAttendances = (classId: number, date: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (items: ClassAttendance[]) => saveClassAttendances(classId, date, items),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: attendanceKey(classId, date) }),
  });
};

const commentsKey = (classId: number, date: string) =>
  ['teacher', 'classes', classId, 'comments', date] as const;

export const useClassComments = (classId: number | undefined, date: string) =>
  useQuery({
    queryKey: commentsKey(classId ?? 0, date),
    queryFn: () => getClassComments(classId!, date),
    enabled: !!classId,
  });

export const useSaveClassComments = (classId: number, date: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (items: ClassComment[]) => saveClassComments(classId, date, items),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: commentsKey(classId, date) }),
  });
};

const LEAVES_KEY = ['teacher', 'leave-requests'] as const;

export const useTeacherLeaveRequests = () =>
  useQuery({ queryKey: LEAVES_KEY, queryFn: getTeacherLeaveRequests });

export const useReviewLeaveRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, review }: { id: number; review: LeaveReview }) =>
      reviewLeaveRequest(id, review),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEAVES_KEY });
      queryClient.invalidateQueries({ queryKey: ['teacher', 'classes'] });
    },
  });
};

const SENT_KEY = ['teacher', 'announcements'] as const;

export const useSentAnnouncements = () =>
  useQuery({ queryKey: SENT_KEY, queryFn: getSentAnnouncements });

export const useSendAnnouncement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: NewAnnouncement) => sendAnnouncement(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: SENT_KEY }),
  });
};
