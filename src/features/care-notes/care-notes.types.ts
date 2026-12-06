export type CareNoteStatus = 'pending' | 'done';

export interface CareNote {
  id: number;
  childId: number;
  childName: string;
  className: string;
  guardianName: string;
  date: string;
  content: string;
  medicineName: string | null;
  dosage: string | null;
  /** Giờ cần làm, dạng HH:MM. */
  giveAt: string | null;
  status: CareNoteStatus;
  doneByName: string | null;
  doneAt: string | null;
  teacherNote: string | null;
  createdAt: string;
}

export interface NewCareNote {
  date: string;
  content: string;
  medicineName: string | null;
  dosage: string | null;
  giveAt: string | null;
}

export interface CareNoteUpdate {
  status: CareNoteStatus;
  teacherNote?: string;
}
