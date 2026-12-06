import { USE_MOCK, USE_MOCK_PARENT, delay } from '@/lib/mock';
import {
  deleteCareNote,
  fetchCareNotes,
  fetchTeacherCareNotes,
  postCareNote,
  putTeacherCareNote,
} from './care-notes.api';
import { careNotesMock } from './care-notes.mock';
import type { CareNote, CareNoteUpdate, NewCareNote } from './care-notes.types';

export const getCareNotes = async (childId: number): Promise<CareNote[]> => {
  if (USE_MOCK_PARENT) return delay(careNotesMock.filter((n) => n.childId === childId));
  const { data } = await fetchCareNotes(childId);
  return data;
};

export const createCareNote = async (childId: number, body: NewCareNote): Promise<CareNote> => {
  if (USE_MOCK_PARENT) {
    const created: CareNote = {
      ...body,
      id: Math.max(0, ...careNotesMock.map((n) => n.id)) + 1,
      childId,
      childName: 'Trần Minh An',
      className: 'Lớp Mầm 2',
      guardianName: 'Nguyễn Thu Hà',
      status: 'pending',
      doneByName: null,
      doneAt: null,
      teacherNote: null,
      createdAt: new Date().toISOString(),
    };
    careNotesMock.unshift(created);
    return delay(created, 500);
  }
  const { data } = await postCareNote(childId, body);
  return data;
};

export const removeCareNote = async (childId: number, id: number): Promise<void> => {
  if (USE_MOCK_PARENT) {
    const i = careNotesMock.findIndex((n) => n.id === id && n.status === 'pending');
    if (i >= 0) careNotesMock.splice(i, 1);
    return delay(undefined);
  }
  await deleteCareNote(childId, id);
};

export const getTeacherCareNotes = async (date: string): Promise<CareNote[]> => {
  if (USE_MOCK) return delay(careNotesMock.filter((n) => n.date === date).map((n) => ({ ...n })));
  const { data } = await fetchTeacherCareNotes(date);
  return data;
};

export const updateTeacherCareNote = async (
  id: number,
  body: CareNoteUpdate
): Promise<CareNote> => {
  if (USE_MOCK) {
    const found = careNotesMock.find((n) => n.id === id);
    if (!found) throw new Error('not found');
    const done = body.status === 'done';
    Object.assign(found, {
      status: body.status,
      doneByName: done ? 'Cô Lan' : null,
      doneAt: done ? new Date().toISOString() : null,
      teacherNote: done ? body.teacherNote || null : null,
    });
    return delay({ ...found }, 400);
  }
  const { data } = await putTeacherCareNote(id, body);
  return data;
};
