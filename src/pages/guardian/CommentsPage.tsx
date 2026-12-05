import React from 'react';
import { Page } from 'zmp-ui';
import Header from '@/components/Header';
import ChildSwitcher from '@/components/ChildSwitcher';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import { addDays, formatDayLabel, toISODate, today } from '@/lib/date';
import { useSelectedChild } from '@/features/me/selected-child';
import { useComments } from '@/features/comments/comments.query';

const PAGE_DAYS = 14;

const CommentsPage: React.FC = () => {
  const { child } = useSelectedChild();
  const [days, setDays] = React.useState(PAGE_DAYS);
  const to = toISODate(today());
  const from = toISODate(addDays(today(), -(days - 1)));
  const { data = [], isLoading, isFetching } = useComments(child?.id, from, to);

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Nhận xét của cô" />
      <ChildSwitcher />
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        {isLoading && <Loading />}
        {!isLoading && data.length === 0 && (
          <EmptyState
            icon="zi-note"
            title="Chưa có nhận xét"
            description="Cô giáo gửi nhận xét vào cuối mỗi ngày học."
          />
        )}
        {data.map((c) => (
          <div key={c.id} className="bg-white rounded-xl p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-body-md font-medium text-brand">{formatDayLabel(c.date)}</span>
              <span className="text-body-sm text-muted">{c.teacherName}</span>
            </div>
            <span className="text-body-lg text-secondary leading-6">{c.content}</span>
          </div>
        ))}
        {!isLoading && data.length > 0 && (
          <button
            onClick={() => setDays(days + PAGE_DAYS)}
            disabled={isFetching}
            className="self-center px-4 py-2 bg-transparent border-none text-body-md font-medium text-brand cursor-pointer"
          >
            {isFetching ? 'Đang tải...' : 'Xem các ngày trước'}
          </button>
        )}
      </div>
    </Page>
  );
};

export default CommentsPage;
