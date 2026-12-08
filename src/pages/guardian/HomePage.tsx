import React from 'react';
import { Page, Icon } from 'zmp-ui';
import { showOAWidget } from 'zmp-sdk';
import { useNavigate } from 'react-router-dom';
import ChildSwitcher from '@/components/ChildSwitcher';
import ShortcutGrid, { Shortcut } from '@/components/ShortcutGrid';
import SectionTitle from '@/components/SectionTitle';
import AnnouncementItem from '@/components/AnnouncementItem';
import StatusBadge from '@/components/StatusBadge';
import { navigateForward, navigateTab } from '@/utils/navigation';
import { PATHS, announcementPath, feePath } from '@/constants/paths';
import { useMe } from '@/features/me/me.query';
import { useSelectedChild } from '@/features/me/selected-child';
import {
  useAnnouncements,
  useUnreadAnnouncementCount,
} from '@/features/announcements/announcements.query';
import { useAttendances } from '@/features/attendance/attendance.query';
import { ATTENDANCE_LABELS } from '@/features/attendance/attendance.labels';
import { useComments } from '@/features/comments/comments.query';
import { useInvoices } from '@/features/invoices/invoices.query';
import { isOpen } from '@/features/invoices/invoices.types';
import { isWeekend, toISODate, toMonthKey, today } from '@/lib/date';
import { formatVND } from '@/lib/money';
import { chatOnZalo } from '@/lib/zalo';

const TodayCard: React.FC = () => {
  const navigate = useNavigate();
  const { child } = useSelectedChild();
  const date = toISODate(today());
  const { data: attendances = [] } = useAttendances(child?.id, toMonthKey(today()));
  const { data: comments = [] } = useComments(child?.id, date, date);
  const attendance = attendances.find((a) => a.date === date);
  const comment = comments[0];

  return (
    <div className="bg-white rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-title-md font-medium text-primary">Hôm nay của bé</span>
        {attendance ? (
          <StatusBadge
            tone={
              attendance.status === 'present'
                ? 'success'
                : attendance.status === 'excused'
                  ? 'warning'
                  : 'danger'
            }
          >
            {ATTENDANCE_LABELS[attendance.status]}
          </StatusBadge>
        ) : (
          <StatusBadge tone="neutral">
            {isWeekend(today()) ? 'Cuối tuần' : 'Chưa điểm danh'}
          </StatusBadge>
        )}
      </div>
      <div
        onClick={() => navigateForward(navigate, PATHS.COMMENTS)}
        className="bg-surface rounded-lg p-3 flex gap-2 cursor-pointer"
      >
        <Icon icon="zi-quote" size={20} className="text-brand shrink-0" />
        <span className="text-body-md text-secondary line-clamp-3">
          {comment
            ? comment.content
            : 'Cô chưa gửi nhận xét hôm nay. Nhận xét thường có vào cuối buổi chiều.'}
        </span>
      </div>
    </div>
  );
};

const UnpaidBanner: React.FC = () => {
  const navigate = useNavigate();
  const { child } = useSelectedChild();
  const { data: invoices = [] } = useInvoices(child?.id);
  const unpaid = invoices.filter(isOpen);
  if (unpaid.length === 0) return null;
  const total = unpaid.reduce((sum, i) => sum + i.remaining, 0);

  return (
    <div
      onClick={() =>
        unpaid.length === 1
          ? navigateForward(navigate, feePath(unpaid[0].id))
          : navigateTab(navigate, PATHS.FEES)
      }
      className="bg-warning/10 border border-warning/30 rounded-xl p-4 flex items-center gap-3 cursor-pointer"
    >
      <Icon icon="zi-warning-circle" className="text-[#b8740a] shrink-0" />
      <div className="flex flex-col flex-1">
        <span className="text-body-lg font-medium text-primary">Cần đóng {formatVND(total)}</span>
        <span className="text-body-md text-meta">{unpaid.map((i) => i.title).join(', ')}</span>
      </div>
      <Icon icon="zi-chevron-right" size={16} className="text-muted" />
    </div>
  );
};

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { data: me } = useMe();
  const { child } = useSelectedChild();
  const { data: announcements = [] } = useAnnouncements();
  const unread = useUnreadAnnouncementCount();

  React.useEffect(() => {
    showOAWidget({
      id: 'oaWidget',
      guidingText: 'Quan tâm OA để nhận thông báo của nhà trường qua Zalo',
      color: '#0068FF',
      paddingTop: '12px',
      paddingBottom: '12px',
      paddingLeft: '16px',
      paddingRight: '16px',
      fontFamily: 'Roboto',
      fontSize: '15px',
      lineHeight: '20px',
    }).catch(() => {});
  }, []);

  const teacher = child?.teachers[0];
  const shortcuts: Shortcut[] = [
    {
      key: 'announcements',
      label: 'Thông báo',
      icon: 'zi-notif',
      color: '#0068ff',
      badge: unread,
      onClick: () => navigateTab(navigate, PATHS.ANNOUNCEMENTS),
    },
    {
      key: 'leave',
      label: 'Xin nghỉ',
      icon: 'zi-calendar',
      color: '#f97316',
      onClick: () => navigateForward(navigate, PATHS.LEAVE_REQUESTS),
    },
    {
      key: 'care-notes',
      label: 'Dặn cô',
      icon: 'zi-reminder',
      color: '#db2777',
      onClick: () => navigateForward(navigate, PATHS.CARE_NOTES),
    },
    {
      key: 'attendance',
      label: 'Điểm danh',
      icon: 'zi-check-circle',
      color: '#12aa52',
      onClick: () => navigateForward(navigate, PATHS.ATTENDANCE),
    },
    {
      key: 'comments',
      label: 'Nhận xét',
      icon: 'zi-note',
      color: '#8b5cf6',
      onClick: () => navigateForward(navigate, PATHS.COMMENTS),
    },
    {
      key: 'fees',
      label: 'Học phí',
      icon: 'zi-qrline',
      color: '#e5383b',
      onClick: () => navigateTab(navigate, PATHS.FEES),
    },
    {
      key: 'contact',
      label: 'Nhắn cô',
      icon: 'zi-chat',
      color: '#0ea5e9',
      onClick: () => teacher && chatOnZalo(teacher.phone),
    },
  ];

  return (
    <Page className="bg-surface">
      <div className="px-4 pt-3 pb-24 flex flex-col gap-3">
        {me && (
          <span className="text-body-md text-meta px-1">
            Xin chào phụ huynh <span className="font-medium text-primary">{me.guardian.name}</span>
          </span>
        )}
        <ChildSwitcher variant="card" />
        <TodayCard />
        <UnpaidBanner />
        <ShortcutGrid items={shortcuts} columns={4} />

        <div id="oaWidget" />

        <SectionTitle
          title="Thông báo mới"
          actionLabel="Xem tất cả"
          onAction={() => navigateTab(navigate, PATHS.ANNOUNCEMENTS)}
        />
        {announcements.slice(0, 3).map((a) => (
          <AnnouncementItem
            key={a.id}
            item={a}
            onClick={() => navigateForward(navigate, announcementPath(a.id))}
          />
        ))}
      </div>
    </Page>
  );
};

export default HomePage;
