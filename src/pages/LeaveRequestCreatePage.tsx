import React from 'react';
import { Page, DatePicker, Input, useSnackbar } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import ChildSwitcher from '@/components/ChildSwitcher';
import { navigateBack } from '@/utils/navigation';
import { addDays, formatDate, toISODate, today } from '@/lib/date';
import { useSelectedChild } from '@/features/me/selected-child';
import { useCreateLeaveRequest } from '@/features/leave-requests/leave-requests.query';

const REASONS = ['Bé bị ốm', 'Gia đình có việc', 'Đi khám bệnh', 'Về quê'];

const LeaveRequestCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const { openSnackbar } = useSnackbar();
  const { child } = useSelectedChild();
  const createLeave = useCreateLeaveRequest(child?.id ?? 0);

  // Đề xuất trong design doc: không xin nghỉ cho ngày đã qua quá 1 ngày.
  const minDate = addDays(today(), -1);
  const [fromDate, setFromDate] = React.useState<Date>(today());
  const [toDate, setToDate] = React.useState<Date>(today());
  const [reason, setReason] = React.useState('');
  // DatePicker của zmp-ui chỉ đọc giá trị lúc khởi tạo, nên đổi key để vẽ lại khi ngày thay đổi.
  const [submitted, setSubmitted] = React.useState(false);

  const toBeforeFrom = toDate < fromDate;
  const reasonMissing = reason.trim() === '';

  const submit = (): void => {
    setSubmitted(true);
    if (!child || toBeforeFrom || reasonMissing) return;
    createLeave.mutate(
      { fromDate: toISODate(fromDate), toDate: toISODate(toDate), reason: reason.trim() },
      {
        onSuccess: () => {
          openSnackbar({
            text: 'Đã gửi đơn, cô giáo sẽ xác nhận sớm.',
            type: 'success',
            duration: 2000,
          });
          navigateBack(navigate);
        },
        onError: () =>
          openSnackbar({ text: 'Chưa gửi được đơn, bố mẹ thử lại nhé.', type: 'error' }),
      }
    );
  };

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Tạo đơn xin nghỉ" />
      <ChildSwitcher />
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <div className="bg-white rounded-xl px-3 py-4 flex flex-col gap-4">
          <DatePicker
            label="Nghỉ từ ngày"
            title="Nghỉ từ ngày"
            key={`from-${toISODate(fromDate)}`}
            defaultValue={fromDate}
            startDate={minDate}
            endDate={addDays(today(), 60)}
            formatPickedValueDisplay={formatDate}
            columnsFormat="DD-MM-YYYY"
            onChange={(d: Date) => {
              setFromDate(d);
              if (toDate < d) setToDate(d);
            }}
          />
          <DatePicker
            label="Đến hết ngày"
            title="Đến hết ngày"
            key={`to-${toISODate(toDate)}`}
            defaultValue={toDate}
            startDate={fromDate}
            endDate={addDays(today(), 90)}
            formatPickedValueDisplay={formatDate}
            columnsFormat="DD-MM-YYYY"
            status={submitted && toBeforeFrom ? 'error' : ''}
            errorText="Ngày kết thúc phải sau ngày bắt đầu"
            onChange={(d: Date) => setToDate(d)}
          />
          <div className="flex flex-col gap-2">
            <Input.TextArea
              label="Lý do"
              placeholder="Ví dụ: Bé bị sốt, gia đình cho bé nghỉ ở nhà"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              maxLength={500}
              showCount
              status={submitted && reasonMissing ? 'error' : ''}
              errorText="Bố mẹ ghi lý do để cô nắm được nhé"
            />
            <div className="flex flex-wrap gap-2">
              {REASONS.map((r) => (
                <span
                  key={r}
                  onClick={() => setReason(r)}
                  className="px-3 py-1 rounded-full bg-icon-bg text-brand text-body-md cursor-pointer"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>
        <p className="text-body-sm text-muted px-1 mt-3">
          Khi cô đồng ý, những ngày này được ghi là nghỉ có phép trong điểm danh của bé.
        </p>
      </div>
      <div className="sticky bottom-0 px-4 py-3 bg-white border-t border-divider">
        <button
          onClick={submit}
          disabled={createLeave.isPending}
          className="w-full py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer disabled:opacity-60"
        >
          {createLeave.isPending ? 'Đang gửi...' : 'Gửi đơn'}
        </button>
      </div>
    </Page>
  );
};

export default LeaveRequestCreatePage;
