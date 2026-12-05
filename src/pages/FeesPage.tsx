import React from 'react';
import { Page, Icon } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import ChildSwitcher from '@/components/ChildSwitcher';
import StatusBadge from '@/components/StatusBadge';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import { navigateForward } from '@/utils/navigation';
import { feePath } from '@/constants/paths';
import { formatDate } from '@/lib/date';
import { formatVND } from '@/lib/money';
import { useSelectedChild } from '@/features/me/selected-child';
import { useInvoices } from '@/features/invoices/invoices.query';

const FeesPage: React.FC = () => {
  const navigate = useNavigate();
  const { child } = useSelectedChild();
  const { data = [], isLoading } = useInvoices(child?.id);
  const unpaid = data.filter((i) => i.status === 'unpaid');
  const paid = data.filter((i) => i.status === 'paid');
  const due = unpaid.reduce((sum, i) => sum + i.total, 0);

  return (
    <Page className="bg-surface">
      <ChildSwitcher />
      <div className="px-4 pt-3 pb-24 flex flex-col gap-3">
        {isLoading && <Loading />}
        {!isLoading && (
          <div className="bg-brand rounded-xl p-4 flex flex-col gap-1 text-white">
            <span className="text-body-md opacity-80">Cần đóng</span>
            <span className="text-[1.75rem] font-semibold leading-9">{formatVND(due)}</span>
            <span className="text-body-sm opacity-80">
              {unpaid.length > 0 ? `${unpaid.length} khoản chưa đóng` : 'Bé đã đóng đủ các khoản'}
            </span>
          </div>
        )}
        {!isLoading && data.length === 0 && (
          <EmptyState icon="zi-qrline" title="Chưa có khoản thu nào" />
        )}
        {[...unpaid, ...paid].map((inv) => (
          <div
            key={inv.id}
            onClick={() => navigateForward(navigate, feePath(inv.id))}
            className="bg-white rounded-xl p-4 flex items-center gap-3 cursor-pointer"
          >
            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <span className="text-body-lg font-medium text-primary">{inv.title}</span>
              <span className="text-body-sm text-muted">
                {inv.status === 'paid' && inv.paidAt
                  ? `Đã đóng ngày ${formatDate(inv.paidAt.slice(0, 10))}`
                  : `Hạn đóng ${formatDate(inv.dueDate)}`}
              </span>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-body-lg font-semibold text-primary">
                {formatVND(inv.total)}
              </span>
              <StatusBadge tone={inv.status === 'paid' ? 'success' : 'warning'}>
                {inv.status === 'paid' ? 'Đã đóng' : 'Chưa đóng'}
              </StatusBadge>
            </div>
            <Icon icon="zi-chevron-right" size={16} className="text-muted" />
          </div>
        ))}
      </div>
    </Page>
  );
};

export default FeesPage;
