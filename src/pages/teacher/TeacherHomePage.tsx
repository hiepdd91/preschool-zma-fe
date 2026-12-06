import React from 'react';
import { Page, Icon } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import ClassSwitcher from '@/components/ClassSwitcher';
import ShortcutGrid, { Shortcut } from '@/components/ShortcutGrid';
import SectionTitle from '@/components/SectionTitle';
import StatusBadge from '@/components/StatusBadge';
import { PATHS } from '@/constants/paths';
import { navigateForward, navigateTab } from '@/utils/navigation';
import { formatDateTime, isWeekend, toISODate, today } from '@/lib/date';
import { useSession } from '@/features/auth/session';
import { useSelectedClass } from '@/features/teacher/selected-class';
import {
  useClassAttendances,
  useSentAnnouncements,
  useTeacherLeaveRequests,
} from '@/features/teacher/teacher.query';
import { useTeacherCareNotes } from '@/features/care-notes/care-notes.query';

const TodayStats: React.FC = () => {
  const navigate = useNavigate();
  const { cls } = useSelectedClass();
  const { data: sheet } = useClassAttendances(cls?.id, toISODate(today()));
  const items = sheet?.items ?? [];
  const present = items.filter((i) => i.status === 'present').length;
  const stats = [
    { label: 'Sĩ số', value: items.length },
    { label: 'Có mặt', value: sheet?.recordedAt ? present : '-' },
    { label: 'Nghỉ', value: sheet?.recordedAt ? items.length - present : '-' },
  ];

  return (
    <div className="bg-white rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-title-md font-medium text-primary">Hôm nay</span>
        {isWeekend(today()) ? (
          <StatusBadge tone="neutral">Cuối tuần</StatusBadge>
        ) : sheet?.recordedAt ? (
          <StatusBadge tone="success">Đã điểm danh</StatusBadge>
        ) : (
          <StatusBadge tone="warning">Chưa điểm danh</StatusBadge>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="bg-surface rounded-lg py-3 flex flex-col items-center">
            <span className="text-title-lg font-semibold text-primary">{s.value}</span>
            <span className="text-body-sm text-meta">{s.label}</span>
          </div>
        ))}
      </div>
      {!sheet?.recordedAt && !isWeekend(today()) && (
        <button
          onClick={() => navigateTab(navigate, PATHS.TEACHER_ATTENDANCE)}
          className="w-full py-2.5 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer"
        >
          Điểm danh ngay
        </button>
      )}
    </div>
  );
};

const TeacherHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { session } = useSession();
  const { data: leaves = [] } = useTeacherLeaveRequests();
  const { data: sent = [] } = useSentAnnouncements();
  const pending = leaves.filter((r) => r.status === 'pending');
  const { data: careNotes = [] } = useTeacherCareNotes(toISODate(today()));
  const notesToDo = careNotes.filter((n) => n.status === 'pending');

  const shortcuts: Shortcut[] = [
    {
      key: 'attendance',
      label: 'Điểm danh',
      icon: 'zi-check-circle',
      color: '#12aa52',
      onClick: () => navigateTab(navigate, PATHS.TEACHER_ATTENDANCE),
    },
    {
      key: 'comments',
      label: 'Nhận xét',
      icon: 'zi-note',
      color: '#8b5cf6',
      onClick: () => navigateForward(navigate, PATHS.TEACHER_COMMENTS),
    },
    {
      key: 'leaves',
      label: 'Đơn nghỉ',
      icon: 'zi-calendar',
      color: '#f97316',
      badge: pending.length,
      onClick: () => navigateForward(navigate, PATHS.TEACHER_LEAVE_REQUESTS),
    },
    {
      key: 'care-notes',
      label: 'Phụ huynh dặn',
      icon: 'zi-reminder',
      color: '#db2777',
      badge: notesToDo.length,
      onClick: () => navigateForward(navigate, PATHS.TEACHER_CARE_NOTES),
    },
    {
      key: 'announce',
      label: 'Gửi thông báo',
      icon: 'zi-send-solid',
      color: '#0068ff',
      onClick: () => navigateForward(navigate, PATHS.TEACHER_ANNOUNCEMENT_CREATE),
    },
  ];

  return (
    <Page className="bg-surface">
      <ClassSwitcher />
      <div className="px-4 pt-3 pb-24 flex flex-col gap-3">
        <span className="text-body-md text-meta px-1">
          Chào cô <span className="font-medium text-primary">{session?.user.name}</span>
        </span>
        <TodayStats />
        {notesToDo.length > 0 && (
          <div
            onClick={() => navigateForward(navigate, PATHS.TEACHER_CARE_NOTES)}
            className="bg-danger/5 border border-danger/20 rounded-xl p-4 flex items-center gap-3 cursor-pointer"
          >
            <Icon icon="zi-reminder" className="text-danger shrink-0" />
            <div className="flex flex-col flex-1">
              <span className="text-body-lg font-medium text-primary">
                {notesToDo.length} lời dặn hôm nay chưa làm
              </span>
              <span className="text-body-md text-meta">
                {notesToDo
                  .map((n) => (n.giveAt ? `${n.childName} (${n.giveAt})` : n.childName))
                  .join(', ')}
              </span>
            </div>
            <Icon icon="zi-chevron-right" size={16} className="text-muted" />
          </div>
        )}
        {pending.length > 0 && (
          <div
            onClick={() => navigateForward(navigate, PATHS.TEACHER_LEAVE_REQUESTS)}
            className="bg-warning/10 border border-warning/30 rounded-xl p-4 flex items-center gap-3 cursor-pointer"
          >
            <Icon icon="zi-calendar" className="text-[#b8740a] shrink-0" />
            <div className="flex flex-col flex-1">
              <span className="text-body-lg font-medium text-primary">
                {pending.length} đơn xin nghỉ chờ duyệt
              </span>
              <span className="text-body-md text-meta">
                {pending.map((r) => r.childName).join(', ')}
              </span>
            </div>
            <Icon icon="zi-chevron-right" size={16} className="text-muted" />
          </div>
        )}
        <ShortcutGrid items={shortcuts} columns={4} />

        <SectionTitle
          title="Thông báo đã gửi"
          actionLabel="Xem tất cả"
          onAction={() => navigateTab(navigate, PATHS.TEACHER_ANNOUNCEMENTS)}
        />
        {sent.slice(0, 3).map((a) => (
          <div key={a.id} className="bg-white rounded-xl p-4 flex flex-col gap-1">
            <span className="text-body-lg font-medium text-primary line-clamp-2">{a.title}</span>
            <span className="text-body-sm text-muted">
              {a.scopeLabel} · {formatDateTime(a.sentAt)} · {a.readCount}/{a.recipientCount} đã đọc
            </span>
          </div>
        ))}
      </div>
    </Page>
  );
};

export default TeacherHomePage;
