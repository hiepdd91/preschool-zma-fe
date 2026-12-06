import React from 'react';
import { Page, DatePicker, Input, Switch, useSnackbar } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import ChildSwitcher from '@/components/ChildSwitcher';
import { navigateBack } from '@/utils/navigation';
import { apiErrorMessage } from '@/lib/api';
import { addDays, formatDate, toISODate, today } from '@/lib/date';
import { useSelectedChild } from '@/features/me/selected-child';
import { useCreateCareNote } from '@/features/care-notes/care-notes.query';
import { CONTENT_PRESETS, GIVE_AT_PRESETS } from '@/features/care-notes/care-notes.labels';

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

const Chip: React.FC<{ active?: boolean; onClick: () => void; children: React.ReactNode }> = ({
  active,
  onClick,
  children,
}) => (
  <span
    onClick={onClick}
    className={`px-3 py-1 rounded-full text-body-md cursor-pointer ${
      active ? 'bg-brand text-white' : 'bg-icon-bg text-brand'
    }`}
  >
    {children}
  </span>
);

const CareNoteCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const { openSnackbar } = useSnackbar();
  const { child } = useSelectedChild();
  const create = useCreateCareNote(child?.id ?? 0);

  const [date, setDate] = React.useState<Date>(today());
  const [hasMedicine, setHasMedicine] = React.useState(false);
  const [medicineName, setMedicineName] = React.useState('');
  const [dosage, setDosage] = React.useState('');
  const [giveAt, setGiveAt] = React.useState('');
  const [content, setContent] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const contentMissing = content.trim() === '';
  const medicineMissing = hasMedicine && medicineName.trim() === '';
  const badTime = giveAt !== '' && !TIME.test(giveAt);

  const submit = (): void => {
    setSubmitted(true);
    if (!child || contentMissing || medicineMissing || badTime) return;
    create.mutate(
      {
        date: toISODate(date),
        content: content.trim(),
        medicineName: hasMedicine ? medicineName.trim() : null,
        dosage: hasMedicine && dosage.trim() ? dosage.trim() : null,
        giveAt: giveAt || null,
      },
      {
        onSuccess: () => {
          openSnackbar({ text: 'Đã gửi lời dặn tới cô.', type: 'success', duration: 2000 });
          navigateBack(navigate);
        },
        onError: (e) =>
          openSnackbar({
            text: apiErrorMessage(e, 'Chưa gửi được, bố mẹ thử lại nhé.'),
            type: 'error',
          }),
      }
    );
  };

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Dặn cô" />
      <ChildSwitcher />
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        <div className="bg-white rounded-xl px-3 py-4 flex flex-col gap-4">
          <DatePicker
            label="Ngày"
            title="Dặn cô cho ngày"
            key={toISODate(date)}
            defaultValue={date}
            startDate={today()}
            endDate={addDays(today(), 7)}
            formatPickedValueDisplay={formatDate}
            columnsFormat="DD-MM-YYYY"
            onChange={(d: Date) => setDate(d)}
          />
          <Switch
            label="Bé có mang thuốc"
            checked={hasMedicine}
            onChange={(e) => setHasMedicine(e.target.checked)}
          />
          {hasMedicine && (
            <>
              <Input
                label="Tên thuốc"
                placeholder="Ví dụ: Siro ho Prospan"
                value={medicineName}
                onChange={(e) => setMedicineName(e.target.value)}
                maxLength={200}
                status={submitted && medicineMissing ? 'error' : ''}
                errorText="Bố mẹ ghi tên thuốc để cô không nhầm nhé"
              />
              <Input
                label="Liều dùng"
                placeholder="Ví dụ: 5ml, 1 gói, 2 giọt mỗi bên mắt"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                maxLength={200}
              />
            </>
          )}
          <div className="flex flex-col gap-2">
            <Input
              label="Giờ (không bắt buộc)"
              placeholder="HH:MM, ví dụ 11:30"
              value={giveAt}
              onChange={(e) => setGiveAt(e.target.value.trim())}
              maxLength={5}
              status={submitted && badTime ? 'error' : ''}
              errorText="Giờ ghi theo dạng 11:30"
            />
            <div className="flex flex-wrap gap-2">
              {GIVE_AT_PRESETS.map((p) => (
                <Chip
                  key={p.time}
                  active={giveAt === p.time}
                  onClick={() => setGiveAt(giveAt === p.time ? '' : p.time)}
                >
                  {p.label} ({p.time})
                </Chip>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Input.TextArea
              label="Lời dặn"
              placeholder="Ví dụ: Bé đang ho, cô cho bé uống thuốc sau bữa trưa giúp em ạ"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={1000}
              showCount
              status={submitted && contentMissing ? 'error' : ''}
              errorText="Bố mẹ ghi lời dặn cho cô nhé"
            />
            <div className="flex flex-wrap gap-2">
              {CONTENT_PRESETS.map((c) => (
                <Chip key={c} onClick={() => setContent(c)}>
                  {c}
                </Chip>
              ))}
            </div>
          </div>
        </div>
        <p className="text-body-sm text-muted px-1">
          Bố mẹ nhớ gửi thuốc kèm tên bé cho cô khi đưa bé tới lớp. Cô sẽ xác nhận trên ứng dụng khi
          đã làm.
        </p>
      </div>
      <div className="sticky bottom-0 px-4 py-3 bg-white border-t border-divider">
        <button
          onClick={submit}
          disabled={create.isPending}
          className="w-full py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer disabled:opacity-60"
        >
          {create.isPending ? 'Đang gửi...' : 'Gửi lời dặn'}
        </button>
      </div>
    </Page>
  );
};

export default CareNoteCreatePage;
