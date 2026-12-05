import React from 'react';
import { Page, useSnackbar } from 'zmp-ui';
import ClassSwitcher from '@/components/ClassSwitcher';
import ChildAvatar from '@/components/ChildAvatar';
import DateStepper from '@/components/DateStepper';
import Loading from '@/components/Loading';
import { formatDateTime, isWeekend, toISODate, today } from '@/lib/date';
import { ATTENDANCE_LABELS } from '@/features/attendance/attendance.labels';
import type { AttendanceStatus } from '@/features/attendance/attendance.types';
import { useSelectedClass } from '@/features/teacher/selected-class';
import { useClassAttendances, useSaveClassAttendances } from '@/features/teacher/teacher.query';
import type { ClassAttendance } from '@/features/teacher/teacher.types';

const OPTIONS: { status: AttendanceStatus; short: string; active: string }[] = [
  { status: 'present', short: 'Có mặt', active: 'bg-success text-white' },
  { status: 'excused', short: 'Có phép', active: 'bg-warning text-white' },
  { status: 'absent', short: 'Không phép', active: 'bg-danger text-white' },
];

const TeacherAttendancePage: React.FC = () => {
  const { openSnackbar } = useSnackbar();
  const { cls } = useSelectedClass();
  const [date, setDate] = React.useState(today());
  const dateKey = toISODate(date);
  const { data: sheet, isLoading } = useClassAttendances(cls?.id, dateKey);
  const save = useSaveClassAttendances(cls?.id ?? 0, dateKey);
  const [items, setItems] = React.useState<ClassAttendance[]>([]);

  React.useEffect(() => {
    if (sheet) setItems(sheet.items);
  }, [sheet]);

  const setStatus = (childId: number, status: AttendanceStatus): void =>
    setItems((prev) => prev.map((i) => (i.childId === childId ? { ...i, status } : i)));

  const absent = items.filter((i) => i.status !== 'present').length;

  const submit = (): void =>
    save.mutate(items, {
      onSuccess: () => openSnackbar({ text: 'Đã lưu điểm danh', type: 'success', duration: 1500 }),
      onError: () => openSnackbar({ text: 'Chưa lưu được, cô thử lại nhé', type: 'error' }),
    });

  return (
    <Page className="bg-surface">
      <ClassSwitcher />
      <DateStepper value={date} onChange={setDate} />
      <div className="px-4 pt-3 pb-40 flex flex-col gap-2">
        {isWeekend(date) && (
          <p className="text-body-sm text-muted px-1 m-0">
            Ngày cuối tuần, thường không cần điểm danh.
          </p>
        )}
        <p className="text-body-sm text-muted px-1 m-0">
          {sheet?.recordedAt
            ? `Đã lưu lúc ${formatDateTime(sheet.recordedAt)}. Sửa rồi lưu lại nếu cần.`
            : 'Cả lớp mặc định có mặt, bé có đơn nghỉ đã duyệt là nghỉ có phép. Cô chỉ cần sửa bé vắng.'}
        </p>
        {isLoading && <Loading />}
        {cls?.children.map((child) => {
          const item = items.find((i) => i.childId === child.id);
          if (!item) return null;
          return (
            <div key={child.id} className="bg-white rounded-xl p-3 flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <ChildAvatar child={child} size={32} />
                <span className="flex-1 text-body-lg text-primary">{child.name}</span>
                {item.onLeave && <span className="text-body-sm text-[#b8740a]">Có đơn nghỉ</span>}
              </div>
              <div className="grid grid-cols-3 gap-1 bg-surface rounded-lg p-1">
                {OPTIONS.map((o) => (
                  <span
                    key={o.status}
                    onClick={() => setStatus(child.id, o.status)}
                    className={`text-center py-1.5 rounded-md text-body-sm font-medium cursor-pointer ${
                      item.status === o.status ? o.active : 'text-meta'
                    }`}
                  >
                    {o.short}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="fixed left-0 right-0 bottom-16 z-20 px-4 py-3 bg-white border-t border-divider flex items-center gap-3">
        <span className="text-body-md text-meta flex-1">
          {items.length - absent}/{items.length} {ATTENDANCE_LABELS.present.toLowerCase()}
        </span>
        <button
          onClick={submit}
          disabled={save.isPending || items.length === 0}
          className="px-6 py-2.5 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer disabled:opacity-60"
        >
          {save.isPending ? 'Đang lưu...' : 'Lưu điểm danh'}
        </button>
      </div>
    </Page>
  );
};

export default TeacherAttendancePage;
