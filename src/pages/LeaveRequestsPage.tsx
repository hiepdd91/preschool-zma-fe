import React from 'react';
import { Page, Icon } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import ChildSwitcher from '@/components/ChildSwitcher';
import StatusBadge from '@/components/StatusBadge';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import { navigateForward } from '@/utils/navigation';
import { PATHS } from '@/constants/paths';
import { formatDate, formatRange, parseISODate } from '@/lib/date';
import { useSelectedChild } from '@/features/me/selected-child';
import { useLeaveRequests } from '@/features/leave-requests/leave-requests.query';
import { LEAVE_STATUS } from '@/features/leave-requests/leave-requests.labels';

const dayCount = (from: string, to: string): number =>
  Math.round((parseISODate(to).getTime() - parseISODate(from).getTime()) / 86400000) + 1;

const LeaveRequestsPage: React.FC = () => {
  const navigate = useNavigate();
  const { child } = useSelectedChild();
  const { data = [], isLoading } = useLeaveRequests(child?.id);

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Xin nghỉ" />
      <ChildSwitcher />
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 flex flex-col gap-3">
        {isLoading && <Loading />}
        {!isLoading && data.length === 0 && (
          <EmptyState
            icon="zi-calendar"
            title="Chưa có đơn xin nghỉ"
            description="Khi bé cần nghỉ học, bố mẹ tạo đơn để cô giáo nắm được."
          />
        )}
        {data.map((r) => (
          <div key={r.id} className="bg-white rounded-xl p-4 flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col">
                <span className="text-body-lg font-medium text-primary">
                  {formatRange(r.fromDate, r.toDate)}
                </span>
                <span className="text-body-sm text-muted">
                  {dayCount(r.fromDate, r.toDate)} ngày · Gửi {formatDate(r.createdAt.slice(0, 10))}
                </span>
              </div>
              <StatusBadge tone={LEAVE_STATUS[r.status].tone}>
                {LEAVE_STATUS[r.status].label}
              </StatusBadge>
            </div>
            <span className="text-body-md text-secondary">{r.reason}</span>
            {r.reviewerName && (
              <div className="bg-surface rounded-lg px-3 py-2 text-body-md text-meta">
                <span className="font-medium text-secondary">{r.reviewerName}</span>
                {r.reviewNote ? `: ${r.reviewNote}` : ' đã xem đơn.'}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="sticky bottom-0 px-4 py-3 bg-white border-t border-divider">
        <button
          onClick={() => navigateForward(navigate, PATHS.LEAVE_REQUEST_CREATE)}
          className="w-full flex items-center justify-center gap-2 py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer"
        >
          <Icon icon="zi-plus" size={20} />
          Tạo đơn xin nghỉ
        </button>
      </div>
    </Page>
  );
};

export default LeaveRequestsPage;
