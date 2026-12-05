import React from 'react';
import { Page, Input, useSnackbar } from 'zmp-ui';
import Header from '@/components/Header';
import ClassSwitcher from '@/components/ClassSwitcher';
import ChildAvatar from '@/components/ChildAvatar';
import DateStepper from '@/components/DateStepper';
import Loading from '@/components/Loading';
import { toISODate, today } from '@/lib/date';
import { useSelectedClass } from '@/features/teacher/selected-class';
import { useClassComments, useSaveClassComments } from '@/features/teacher/teacher.query';

const TeacherCommentsPage: React.FC = () => {
  const { openSnackbar } = useSnackbar();
  const { cls } = useSelectedClass();
  const [date, setDate] = React.useState(today());
  const dateKey = toISODate(date);
  const { data, isLoading } = useClassComments(cls?.id, dateKey);
  const save = useSaveClassComments(cls?.id ?? 0, dateKey);
  const [drafts, setDrafts] = React.useState<Record<number, string>>({});

  React.useEffect(() => {
    setDrafts(Object.fromEntries((data ?? []).map((c) => [c.childId, c.content])));
  }, [data]);

  const filled = Object.values(drafts).filter((v) => v.trim()).length;

  const submit = (): void =>
    save.mutate(
      Object.entries(drafts)
        .filter(([, content]) => content.trim())
        .map(([childId, content]) => ({ childId: Number(childId), content: content.trim() })),
      {
        onSuccess: () =>
          openSnackbar({
            text: 'Đã lưu, phụ huynh nhận tin tổng hợp lúc 19h',
            type: 'success',
            duration: 2000,
          }),
        onError: () => openSnackbar({ text: 'Chưa lưu được, cô thử lại nhé', type: 'error' }),
      }
    );

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Nhận xét trong ngày" />
      <ClassSwitcher />
      <DateStepper value={date} onChange={setDate} />
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-2">
        {isLoading && <Loading />}
        {!isLoading &&
          cls?.children.map((child) => (
            <div key={child.id} className="bg-white rounded-xl p-3 flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <ChildAvatar child={child} size={32} />
                <span className="text-body-lg text-primary">{child.name}</span>
              </div>
              <Input.TextArea
                placeholder="Ăn, ngủ, hoạt động nổi bật hôm nay..."
                value={drafts[child.id] ?? ''}
                onChange={(e) => setDrafts((d) => ({ ...d, [child.id]: e.target.value }))}
                maxLength={500}
                autoHeight
              />
            </div>
          ))}
      </div>
      <div className="px-4 py-3 bg-white border-t border-divider flex items-center gap-3">
        <span className="text-body-md text-meta flex-1">
          {filled}/{cls?.children.length ?? 0} bé có nhận xét
        </span>
        <button
          onClick={submit}
          disabled={save.isPending}
          className="px-6 py-2.5 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer disabled:opacity-60"
        >
          {save.isPending ? 'Đang lưu...' : 'Lưu nhận xét'}
        </button>
      </div>
    </Page>
  );
};

export default TeacherCommentsPage;
