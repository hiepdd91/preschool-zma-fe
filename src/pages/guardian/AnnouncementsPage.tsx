import React from 'react';
import { Page, Tabs } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import AnnouncementItem from '@/components/AnnouncementItem';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import { navigateForward } from '@/utils/navigation';
import { announcementPath } from '@/constants/paths';
import { useAnnouncements } from '@/features/announcements/announcements.query';

const AnnouncementsPage: React.FC = () => {
  const navigate = useNavigate();
  const { data = [], isLoading } = useAnnouncements();
  const [filter, setFilter] = React.useState<'all' | 'unread'>('all');
  const items = filter === 'unread' ? data.filter((a) => !a.readAt) : data;

  return (
    <Page className="bg-surface">
      <div className="bg-white">
        <Tabs activeKey={filter} onChange={(key) => setFilter(key as 'all' | 'unread')}>
          <Tabs.Tab key="all" label="Tất cả" />
          <Tabs.Tab key="unread" label={`Chưa đọc (${data.filter((a) => !a.readAt).length})`} />
        </Tabs>
      </div>
      <div className="px-4 pt-3 pb-24 flex flex-col gap-3">
        {isLoading && <Loading />}
        {!isLoading && items.length === 0 && (
          <EmptyState
            icon="zi-inbox"
            title={filter === 'unread' ? 'Đã đọc hết thông báo' : 'Chưa có thông báo'}
            description="Thông báo của nhà trường và cô giáo sẽ hiện ở đây."
          />
        )}
        {items.map((a) => (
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

export default AnnouncementsPage;
