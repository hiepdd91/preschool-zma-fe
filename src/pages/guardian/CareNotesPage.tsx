import React from 'react';
import { Page, Icon, useSnackbar } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import ChildSwitcher from '@/components/ChildSwitcher';
import CareNoteCard from '@/components/CareNoteCard';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import { navigateForward } from '@/utils/navigation';
import { PATHS } from '@/constants/paths';
import { apiErrorMessage } from '@/lib/api';
import { formatDayLabel, formatDateTime } from '@/lib/date';
import { useSelectedChild } from '@/features/me/selected-child';
import { useCareNotes, useDeleteCareNote } from '@/features/care-notes/care-notes.query';

const CareNotesPage: React.FC = () => {
  const navigate = useNavigate();
  const { openSnackbar } = useSnackbar();
  const { child } = useSelectedChild();
  const { data = [], isLoading, isError, refetch } = useCareNotes(child?.id);
  const remove = useDeleteCareNote(child?.id ?? 0);

  const withdraw = (id: number): void =>
    remove.mutate(id, {
      onSuccess: () =>
        openSnackbar({ text: 'Đã thu hồi lời dặn', type: 'success', duration: 1500 }),
      onError: (e) =>
        openSnackbar({
          text: apiErrorMessage(e, 'Chưa thu hồi được, bố mẹ thử lại nhé.'),
          type: 'error',
        }),
    });

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Dặn cô" />
      <ChildSwitcher />
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 flex flex-col gap-3">
        {isLoading && <Loading />}
        {isError && (
          <EmptyState
            icon="zi-warning-circle"
            title="Chưa tải được lời dặn"
            description="Bố mẹ kiểm tra mạng rồi thử lại nhé."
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
        {!isLoading && !isError && data.length === 0 && (
          <EmptyState
            icon="zi-reminder"
            title="Chưa có lời dặn nào"
            description="Bé mang thuốc tới lớp hay cần cô lưu ý điều gì, bố mẹ dặn cô ở đây nhé."
          />
        )}
        {data.map((n) => (
          <CareNoteCard
            key={n.id}
            note={n}
            title={formatDayLabel(n.date)}
            subtitle={`Gửi ${formatDateTime(n.createdAt)}`}
          >
            {n.status === 'pending' && (
              <button
                onClick={() => withdraw(n.id)}
                disabled={remove.isPending}
                className="self-end px-3 py-1 bg-transparent border-none text-body-md text-danger cursor-pointer disabled:opacity-60"
              >
                Thu hồi
              </button>
            )}
          </CareNoteCard>
        ))}
      </div>
      <div className="sticky bottom-0 px-4 py-3 bg-white border-t border-divider">
        <button
          onClick={() => navigateForward(navigate, PATHS.CARE_NOTE_CREATE)}
          className="w-full flex items-center justify-center gap-2 py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer"
        >
          <Icon icon="zi-plus" size={20} />
          Dặn cô
        </button>
      </div>
    </Page>
  );
};

export default CareNotesPage;
