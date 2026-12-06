import React from 'react';
import { Page, Tabs, Sheet, Input, useSnackbar } from 'zmp-ui';
import Header from '@/components/Header';
import DateStepper from '@/components/DateStepper';
import CareNoteCard from '@/components/CareNoteCard';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import { apiErrorMessage } from '@/lib/api';
import { toISODate, today } from '@/lib/date';
import {
  useTeacherCareNotes,
  useUpdateTeacherCareNote,
} from '@/features/care-notes/care-notes.query';
import type { CareNote, CareNoteUpdate } from '@/features/care-notes/care-notes.types';

const TeacherCareNotesPage: React.FC = () => {
  const { openSnackbar } = useSnackbar();
  const [day, setDay] = React.useState<Date>(today());
  const { data = [], isLoading, isError, refetch } = useTeacherCareNotes(toISODate(day));
  const update = useUpdateTeacherCareNote();
  const [tab, setTab] = React.useState<'pending' | 'done'>('pending');
  const [confirming, setConfirming] = React.useState<CareNote | null>(null);
  const [note, setNote] = React.useState('');

  const open = (n: CareNote | null): void => {
    setConfirming(n);
    setNote('');
  };

  const items = data.filter((n) => n.status === tab);
  const pendingCount = data.filter((n) => n.status === 'pending').length;
  const manyClasses = new Set(data.map((n) => n.className)).size > 1;

  const save = (n: CareNote, body: CareNoteUpdate): void =>
    update.mutate(
      { id: n.id, update: body },
      {
        onSuccess: () => {
          open(null);
          openSnackbar({
            text:
              body.status === 'done' ? 'Đã báo phụ huynh là cô đã làm' : 'Đã chuyển lại chưa làm',
            type: 'success',
            duration: 1500,
          });
        },
        onError: (e) =>
          openSnackbar({
            text: apiErrorMessage(e, 'Chưa lưu được, cô thử lại nhé'),
            type: 'error',
          }),
      }
    );

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Phụ huynh dặn" />
      <DateStepper value={day} onChange={setDay} />
      <div className="bg-white">
        <Tabs activeKey={tab} onChange={(k) => setTab(k as 'pending' | 'done')}>
          <Tabs.Tab key="pending" label={`Chưa làm (${pendingCount})`} />
          <Tabs.Tab key="done" label="Đã làm" />
        </Tabs>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        {isLoading && <Loading />}
        {isError && (
          <EmptyState
            icon="zi-warning-circle"
            title="Chưa tải được lời dặn"
            description="Cô kiểm tra mạng rồi thử lại nhé."
          />
        )}
        {isError && (
          <button
            onClick={() => refetch()}
            className="self-center px-4 py-2 bg-brand border-none rounded-full text-body-md font-medium text-white cursor-pointer"
          >
            Thử lại
          </button>
        )}
        {!isLoading && !isError && items.length === 0 && (
          <EmptyState
            icon="zi-check-circle"
            title={tab === 'pending' ? 'Không còn lời dặn nào cần làm' : 'Chưa làm lời dặn nào'}
          />
        )}
        {items.map((n) => (
          <CareNoteCard
            key={n.id}
            note={n}
            title={manyClasses ? `${n.childName} · ${n.className}` : n.childName}
            subtitle={`${n.guardianName} dặn`}
          >
            {n.status === 'pending' ? (
              <button
                onClick={() => open(n)}
                disabled={update.isPending}
                className="py-2 bg-brand border-none rounded-full text-body-md font-medium text-white cursor-pointer disabled:opacity-60"
              >
                Đã làm
              </button>
            ) : (
              <button
                onClick={() => save(n, { status: 'pending' })}
                disabled={update.isPending}
                className="self-end px-3 py-1 bg-transparent border-none text-body-md text-meta cursor-pointer disabled:opacity-60"
              >
                Bấm nhầm, chuyển lại chưa làm
              </button>
            )}
          </CareNoteCard>
        ))}
      </div>

      <Sheet
        visible={!!confirming}
        onClose={() => open(null)}
        autoHeight
        mask
        handler
        swipeToClose
        title={confirming ? `Đã làm cho bé ${confirming.childName}` : ''}
      >
        <div className="px-4 pb-6 flex flex-col gap-3">
          <Input.TextArea
            placeholder="Nhắn thêm cho phụ huynh (không bắt buộc), ví dụ: Bé uống hết thuốc"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={300}
          />
          <button
            onClick={() =>
              confirming &&
              save(confirming, { status: 'done', teacherNote: note.trim() || undefined })
            }
            disabled={update.isPending}
            className="py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer disabled:opacity-60"
          >
            Xác nhận đã làm
          </button>
        </div>
      </Sheet>
    </Page>
  );
};

export default TeacherCareNotesPage;
