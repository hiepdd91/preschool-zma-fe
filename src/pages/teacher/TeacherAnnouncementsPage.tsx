import React from 'react';
import { Page, Icon } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import { PATHS } from '@/constants/paths';
import { navigateForward } from '@/utils/navigation';
import { formatDateTime } from '@/lib/date';
import { useSentAnnouncements } from '@/features/teacher/teacher.query';

const TeacherAnnouncementsPage: React.FC = () => {
  const navigate = useNavigate();
  const { data = [], isLoading } = useSentAnnouncements();

  return (
    <Page className="bg-surface">
      <div className="px-4 pt-3 pb-36 flex flex-col gap-3">
        {isLoading && <Loading />}
        {!isLoading && data.length === 0 && (
          <EmptyState icon="zi-send-solid" title="Cô chưa gửi thông báo nào" />
        )}
        {data.map((a) => {
          const ratio = a.recipientCount ? a.readCount / a.recipientCount : 0;
          return (
            <div key={a.id} className="bg-white rounded-xl p-4 flex flex-col gap-2">
              <span className="text-body-lg font-medium text-primary line-clamp-2">{a.title}</span>
              <span className="text-body-md text-meta line-clamp-2">{a.content}</span>
              <span className="text-body-sm text-muted">
                Gửi tới {a.scopeLabel} · {formatDateTime(a.sentAt)}
              </span>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-surface rounded-full overflow-hidden">
                  <div
                    className="h-full bg-success rounded-full"
                    style={{ width: `${ratio * 100}%` }}
                  />
                </div>
                <span className="text-body-sm text-meta">
                  {a.readCount}/{a.recipientCount} phụ huynh đã đọc
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <button
        onClick={() => navigateForward(navigate, PATHS.TEACHER_ANNOUNCEMENT_CREATE)}
        className="fixed right-4 bottom-20 flex items-center gap-2 px-5 py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white shadow-lg cursor-pointer z-20"
      >
        <Icon icon="zi-plus" size={20} />
        Thông báo mới
      </button>
    </Page>
  );
};

export default TeacherAnnouncementsPage;
