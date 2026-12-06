import React from 'react';
import { Icon } from 'zmp-ui';
import StatusBadge from '@/components/StatusBadge';
import { CARE_NOTE_STATUS } from '@/features/care-notes/care-notes.labels';
import type { CareNote } from '@/features/care-notes/care-notes.types';

const pad = (n: number): string => String(n).padStart(2, '0');
const clock = (iso: string): string => {
  const d = new Date(iso);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

/** Một lời dặn: tiêu đề do màn gọi truyền vào, phần thuốc và phản hồi của cô dùng chung. */
const CareNoteCard: React.FC<{
  note: CareNote;
  title: React.ReactNode;
  subtitle: React.ReactNode;
  children?: React.ReactNode;
}> = ({ note, title, subtitle, children }) => (
  <div className="bg-white rounded-xl p-4 flex flex-col gap-2">
    <div className="flex items-start justify-between gap-2">
      <div className="flex flex-col">
        <span className="text-body-lg font-medium text-primary">{title}</span>
        <span className="text-body-sm text-muted">{subtitle}</span>
      </div>
      <StatusBadge tone={CARE_NOTE_STATUS[note.status].tone}>
        {CARE_NOTE_STATUS[note.status].label}
      </StatusBadge>
    </div>
    {(note.medicineName || note.giveAt) && (
      <div className="flex flex-wrap gap-2">
        {note.giveAt && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand/10 text-brand text-body-sm font-medium">
            <Icon icon="zi-clock-1" size={14} />
            {note.giveAt}
          </span>
        )}
        {note.medicineName && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-danger/10 text-danger text-body-sm font-medium">
            💊 {note.medicineName}
            {note.dosage ? ` · ${note.dosage}` : ''}
          </span>
        )}
      </div>
    )}
    <span className="text-body-md text-secondary whitespace-pre-line">{note.content}</span>
    {note.status === 'done' && note.doneAt && (
      <div className="bg-surface rounded-lg px-3 py-2 text-body-md text-meta">
        <span className="font-medium text-secondary">{note.doneByName ?? 'Cô'}</span> đã làm lúc{' '}
        {clock(note.doneAt)}
        {note.teacherNote ? `: ${note.teacherNote}` : '.'}
      </div>
    )}
    {children}
  </div>
);

export default CareNoteCard;
