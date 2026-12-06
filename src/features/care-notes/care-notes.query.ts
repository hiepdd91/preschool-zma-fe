import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createCareNote,
  getCareNotes,
  getTeacherCareNotes,
  removeCareNote,
  updateTeacherCareNote,
} from './care-notes.service';
import type { CareNoteUpdate, NewCareNote } from './care-notes.types';

const childKey = (childId: number) => ['children', childId, 'care-notes'] as const;
const TEACHER_KEY = ['teacher', 'care-notes'] as const;

export const useCareNotes = (childId: number | undefined) =>
  useQuery({
    queryKey: childKey(childId ?? 0),
    queryFn: () => getCareNotes(childId!),
    enabled: !!childId,
  });

export const useCreateCareNote = (childId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: NewCareNote) => createCareNote(childId, body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: childKey(childId) }),
  });
};

export const useDeleteCareNote = (childId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => removeCareNote(childId, id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: childKey(childId) }),
  });
};

export const useTeacherCareNotes = (date: string) =>
  useQuery({ queryKey: [...TEACHER_KEY, date], queryFn: () => getTeacherCareNotes(date) });

export const useUpdateTeacherCareNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, update }: { id: number; update: CareNoteUpdate }) =>
      updateTeacherCareNote(id, update),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: TEACHER_KEY }),
  });
};
