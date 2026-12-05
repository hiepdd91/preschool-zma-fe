import React from 'react';
import { Page, Icon } from 'zmp-ui';
import Header from '@/components/Header';
import ChildSwitcher from '@/components/ChildSwitcher';
import Loading from '@/components/Loading';
import { formatMonth, toISODate, toMonthKey, today } from '@/lib/date';
import { useSelectedChild } from '@/features/me/selected-child';
import { useAttendances } from '@/features/attendance/attendance.query';
import { ATTENDANCE_COLORS, ATTENDANCE_LABELS } from '@/features/attendance/attendance.labels';
import type { AttendanceStatus } from '@/features/attendance/attendance.types';

const WEEK_HEAD = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const STATUSES: AttendanceStatus[] = ['present', 'excused', 'absent'];

// Các ô của lịch tháng, tuần bắt đầu từ thứ Hai; null là ô trống đầu tháng.
const monthCells = (month: Date): (Date | null)[] => {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7;
  return [
    ...Array<null>(lead).fill(null),
    ...Array.from(
      { length: days },
      (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)
    ),
  ];
};

const AttendancePage: React.FC = () => {
  const { child } = useSelectedChild();
  const [month, setMonth] = React.useState(
    () => new Date(today().getFullYear(), today().getMonth(), 1)
  );
  const monthKey = toMonthKey(month);
  const { data = [], isLoading } = useAttendances(child?.id, monthKey);

  const byDate = new Map(data.map((a) => [a.date, a.status]));
  const counts = STATUSES.map((s) => ({
    status: s,
    count: data.filter((a) => a.status === s).length,
  }));
  const isCurrentMonth = monthKey === toMonthKey(today());
  const todayKey = toISODate(today());

  const shift = (delta: number): void =>
    setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1));

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Điểm danh" />
      <ChildSwitcher />
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        <div className="bg-white rounded-xl p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div
              onClick={() => shift(-1)}
              className="w-9 h-9 flex items-center justify-center cursor-pointer"
            >
              <Icon icon="zi-chevron-left" />
            </div>
            <span className="text-title-md font-medium text-primary">{formatMonth(monthKey)}</span>
            <div
              onClick={() => !isCurrentMonth && shift(1)}
              className={`w-9 h-9 flex items-center justify-center ${isCurrentMonth ? 'opacity-30' : 'cursor-pointer'}`}
            >
              <Icon icon="zi-chevron-right" />
            </div>
          </div>

          {isLoading ? (
            <Loading />
          ) : (
            <div className="grid grid-cols-7 gap-y-2 text-center">
              {WEEK_HEAD.map((d) => (
                <span key={d} className="text-body-sm text-muted">
                  {d}
                </span>
              ))}
              {monthCells(month).map((day, i) => {
                if (!day) return <span key={`empty-${i}`} />;
                const key = toISODate(day);
                const status = byDate.get(key);
                return (
                  <div key={key} className="flex flex-col items-center gap-1">
                    <span
                      className={`w-8 h-8 flex items-center justify-center rounded-full text-body-md ${
                        key === todayKey
                          ? 'border border-brand text-brand font-medium'
                          : 'text-primary'
                      }`}
                    >
                      {day.getDate()}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${status ? ATTENDANCE_COLORS[status] : ''}`}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-4 grid grid-cols-3 gap-2">
          {counts.map(({ status, count }) => (
            <div key={status} className="flex flex-col items-center gap-1">
              <span className="text-title-lg font-semibold text-primary">{count}</span>
              <span className="flex items-center gap-1 text-body-sm text-meta">
                <span className={`w-2 h-2 rounded-full ${ATTENDANCE_COLORS[status]}`} />
                {ATTENDANCE_LABELS[status]}
              </span>
            </div>
          ))}
        </div>
        <p className="text-body-sm text-muted px-1 m-0">
          Ngày có đơn xin nghỉ được cô đồng ý sẽ tự ghi là nghỉ có phép.
        </p>
      </div>
    </Page>
  );
};

export default AttendancePage;
