import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { CareNote, CareNoteUpdate, NewCareNote } from './care-notes.types';

export const fetchCareNotes = (childId: number) =>
  api.get<CareNote[]>(ENDPOINTS.CARE_NOTES(childId));

export const postCareNote = (childId: number, body: NewCareNote) =>
  api.post<CareNote>(ENDPOINTS.CARE_NOTES(childId), body);

export const deleteCareNote = (childId: number, id: number) =>
  api.delete(ENDPOINTS.CARE_NOTE(childId, id));

export const fetchTeacherCareNotes = (date: string) =>
  api.get<CareNote[]>(ENDPOINTS.TEACHER_CARE_NOTES, { params: { date } });

export const putTeacherCareNote = (id: number, body: CareNoteUpdate) =>
  api.put<CareNote>(ENDPOINTS.TEACHER_CARE_NOTE(id), body);
