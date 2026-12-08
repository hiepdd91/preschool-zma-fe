import React from 'react';
import { Page, Icon, useSnackbar } from 'zmp-ui';
import { saveImageToGallery } from 'zmp-sdk';
import { useParams } from 'react-router-dom';
import Header from '@/components/Header';
import StatusBadge from '@/components/StatusBadge';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import { formatDate } from '@/lib/date';
import { formatVND } from '@/lib/money';
import { copyText } from '@/lib/zalo';
import { useSelectedChild } from '@/features/me/selected-child';
import { useInvoices } from '@/features/invoices/invoices.query';
import { isOpen, statusOf } from '@/features/invoices/invoices.types';

const CopyRow: React.FC<{
  label: string;
  value: string;
  display?: string;
  onCopy: (v: string) => void;
}> = ({ label, value, display, onCopy }) => (
  <div className="flex items-center justify-between gap-3 py-2">
    <span className="text-body-md text-meta shrink-0">{label}</span>
    <div className="flex items-center gap-2 min-w-0" onClick={() => onCopy(value)}>
      <span className="text-body-md font-medium text-primary truncate">{display ?? value}</span>
      <Icon icon="zi-copy" size={18} className="text-brand cursor-pointer shrink-0" />
    </div>
  </div>
);

const FeeDetailPage: React.FC = () => {
  const { id } = useParams();
  const { openSnackbar } = useSnackbar();
  const { child } = useSelectedChild();
  const { data = [], isLoading } = useInvoices(child?.id);
  const inv = data.find((i) => i.id === Number(id));

  const copy = (value: string): void => {
    copyText(value)
      .then(() => openSnackbar({ text: 'Đã sao chép', type: 'success', duration: 1200 }))
      .catch(() => openSnackbar({ text: 'Không sao chép được', type: 'error' }));
  };

  const saveQr = (): void => {
    if (!inv?.transfer) return;
    saveImageToGallery({ imageUrl: inv.transfer.qrImageUrl })
      .then(() => openSnackbar({ text: 'Đã lưu mã QR vào máy', type: 'success' }))
      .catch(() =>
        openSnackbar({ text: 'Không lưu được ảnh, bố mẹ chụp màn hình giúp nhé', type: 'error' })
      );
  };

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title={inv?.title ?? 'Học phí'} />
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-8 flex flex-col gap-3">
        {isLoading && <Loading />}
        {!isLoading && !inv && (
          <EmptyState icon="zi-warning-circle" title="Không tìm thấy khoản thu" />
        )}
        {inv && (
          <>
            <div className="bg-white rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-body-md text-meta">{child?.name}</span>
                <StatusBadge tone={statusOf(inv).tone}>{statusOf(inv).label}</StatusBadge>
              </div>
              <div className="flex flex-col">
                {inv.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between gap-3 py-2 border-b border-divider"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="text-body-md text-secondary">{item.name}</span>
                      {item.note && <span className="text-body-sm text-muted">{item.note}</span>}
                    </div>
                    <span
                      className={`text-body-md shrink-0 ${item.amount < 0 ? 'text-success' : 'text-primary'}`}
                    >
                      {formatVND(item.amount)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-3">
                  <span className="text-body-lg font-medium text-primary">Tổng cộng</span>
                  <span className="text-title-md font-semibold text-primary">
                    {formatVND(inv.total)}
                  </span>
                </div>
                {inv.payments.map((p, index) => (
                  <div key={index} className="flex justify-between pt-2">
                    <span className="text-body-md text-secondary">
                      Đã đóng ngày {formatDate(p.paidOn.slice(0, 10))}
                      {p.method === 'cash' ? ' (tiền mặt)' : ''}
                    </span>
                    <span className="text-body-md text-success">-{formatVND(p.amount)}</span>
                  </div>
                ))}
                {isOpen(inv) && inv.payments.length > 0 && (
                  <div className="flex justify-between pt-2">
                    <span className="text-body-lg font-medium text-primary">Còn phải đóng</span>
                    <span className="text-title-md font-semibold text-primary">
                      {formatVND(inv.remaining)}
                    </span>
                  </div>
                )}
              </div>
              <span className="text-body-sm text-muted">
                {inv.status === 'paid' && inv.paidAt
                  ? `Nhà trường xác nhận đã thu ngày ${formatDate(inv.paidAt.slice(0, 10))}`
                  : `Hạn đóng ${formatDate(inv.dueDate)}`}
              </span>
              {inv.note && <span className="text-body-md text-secondary">{inv.note}</span>}
            </div>

            {isOpen(inv) && !inv.transfer && (
              <div className="bg-white rounded-xl p-4 text-body-md text-secondary">
                Nhà trường chưa cập nhật tài khoản nhận chuyển khoản. Bố mẹ liên hệ kế toán để đóng{' '}
                {formatVND(inv.remaining)} giúp nhé.
              </div>
            )}
            {isOpen(inv) && inv.transfer && (
              <div className="bg-white rounded-xl p-4 flex flex-col gap-3">
                <span className="text-title-md font-medium text-primary">Chuyển khoản</span>
                <div className="flex flex-col items-center gap-2">
                  <img
                    src={inv.transfer.qrImageUrl}
                    alt="Mã VietQR"
                    className="w-60 h-auto rounded-lg border border-divider bg-white"
                  />
                  <button
                    onClick={saveQr}
                    className="flex items-center gap-1 px-3 py-1.5 bg-icon-bg border-none rounded-full text-body-md text-brand cursor-pointer"
                  >
                    <Icon icon="zi-download" size={18} />
                    Lưu mã QR
                  </button>
                </div>
                <div className="flex flex-col divide-y divide-divider">
                  <div className="flex items-center justify-between gap-3 py-2">
                    <span className="text-body-md text-meta">Ngân hàng</span>
                    <span className="text-body-md font-medium text-primary">
                      {inv.transfer.bankName}
                    </span>
                  </div>
                  <CopyRow label="Số tài khoản" value={inv.transfer.accountNo} onCopy={copy} />
                  <div className="flex items-center justify-between gap-3 py-2">
                    <span className="text-body-md text-meta">Chủ tài khoản</span>
                    <span className="text-body-md font-medium text-primary text-right">
                      {inv.transfer.accountName}
                    </span>
                  </div>
                  <CopyRow
                    label="Số tiền"
                    value={String(inv.remaining)}
                    display={formatVND(inv.remaining)}
                    onCopy={copy}
                  />
                  <CopyRow label="Nội dung" value={inv.transfer.content} onCopy={copy} />
                </div>
                <p className="text-body-sm text-muted m-0">
                  Bố mẹ giữ nguyên nội dung chuyển khoản để kế toán đối chiếu. Trạng thái sẽ chuyển
                  sang "Đã đóng" sau khi nhà trường xác nhận đã nhận đủ tiền.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </Page>
  );
};

export default FeeDetailPage;
