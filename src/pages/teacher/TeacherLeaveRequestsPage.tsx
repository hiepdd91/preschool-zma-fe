import React from 'react';
import { Page, Tabs, Sheet, Input, useSnackbar } from 'zmp-ui';
import Header from '@/components/Header';
import StatusBadge from '@/components/StatusBadge';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import { formatDate, formatRange } from '@/lib/date';
import { LEAVE_STATUS } from '@/features/leave-requests/leave-requests.labels';
import { useReviewLeaveRequest, useTeacherLeaveRequests } from '@/features/teacher/teacher.query';
import type { LeaveReview, TeacherLeaveRequest } from '@/features/teacher/teacher.types';

const TeacherLeaveRequestsPage: React.FC = () => {
  const { openSnackbar } = useSnackbar();
  const { data = [], isLoading } = useTeacherLeaveRequests();
  const review = useReviewLeaveRequest();
  const [tab, setTab] = React.useState<'pending' | 'done'>('pending');
  const [rejecting, setRejecting] = React.useState<TeacherLeaveRequest | null>(null);
  const [note, setNote] = React.useState('');

  const items = data.filter((r) =>
    tab === 'pending' ? r.status === 'pending' : r.status !== 'pending'
  );
  const pendingCount = data.filter((r) => r.status === 'pending').length;

  const submit = (r: TeacherLeaveRequest, body: LeaveReview): void =>
    review.mutate(
      { id: r.id, review: body },
      {
        onSuccess: () => {
          setRejecting(null);
          setNote('');
          openSnackbar({
            text:
              body.status === 'approved'
                ? 'Đã đồng ý, ngày nghỉ được ghi vào điểm danh'
                : 'Đã từ chối đơn',
            type: 'success',
            duration: 1800,
          });
        },
        onError: () => openSnackbar({ text: 'Chưa lưu được, cô thử lại nhé', type: 'error' }),
      }
    );

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Đơn xin nghỉ" />
      <div className="bg-white">
        <Tabs activeKey={tab} onChange={(k) => setTab(k as 'pending' | 'done')}>
          <Tabs.Tab key="pending" label={`Chờ duyệt (${pendingCount})`} />
          <Tabs.Tab key="done" label="Đã xử lý" />
        </Tabs>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        {isLoading && <Loading />}
        {!isLoading && items.length === 0 && (
          <EmptyState
            icon="zi-check-circle"
            title={tab === 'pending' ? 'Không có đơn chờ duyệt' : 'Chưa có đơn nào'}
          />
        )}
        {items.map((r) => (
          <div key={r.id} className="bg-white rounded-xl p-4 flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col">
                <span className="text-body-lg font-medium text-primary">{r.childName}</span>
                <span className="text-body-sm text-muted">
                  {r.guardianName} gửi {formatDate(r.createdAt.slice(0, 10))}
                </span>
              </div>
              <StatusBadge tone={LEAVE_STATUS[r.status].tone}>
                {LEAVE_STATUS[r.status].label}
              </StatusBadge>
            </div>
            <span className="text-body-md font-medium text-secondary">
              Nghỉ {formatRange(r.fromDate, r.toDate)}
            </span>
            <span className="text-body-md text-secondary">{r.reason}</span>
            {r.reviewNote && (
              <span className="text-body-sm text-meta">Ghi chú: {r.reviewNote}</span>
            )}
            {r.status === 'pending' && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setRejecting(r)}
                  className="py-2 bg-surface border-none rounded-full text-body-md font-medium text-danger cursor-pointer"
                >
                  Từ chối
                </button>
                <button
                  onClick={() => submit(r, { status: 'approved', note: '' })}
                  disabled={review.isPending}
                  className="py-2 bg-brand border-none rounded-full text-body-md font-medium text-white cursor-pointer disabled:opacity-60"
                >
                  Đồng ý
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <Sheet
        visible={!!rejecting}
        onClose={() => setRejecting(null)}
        autoHeight
        mask
        handler
        swipeToClose
        title="Từ chối đơn"
      >
        <div className="px-4 pb-6 flex flex-col gap-3">
          <Input.TextArea
            placeholder="Lý do để phụ huynh nắm được (không bắt buộc)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={300}
          />
          <button
            onClick={() => rejecting && submit(rejecting, { status: 'rejected', note })}
            disabled={review.isPending}
            className="py-3 bg-danger border-none rounded-full text-body-lg font-medium text-white cursor-pointer disabled:opacity-60"
          >
            Từ chối đơn
          </button>
        </div>
      </Sheet>
    </Page>
  );
};

export default TeacherLeaveRequestsPage;
