import React from 'react';
import { formatDateTime } from '@/lib/date';
import type { Announcement } from '@/features/announcements/announcements.types';

const AnnouncementItem: React.FC<{ item: Announcement; onClick: () => void }> = ({
  item,
  onClick,
}) => (
  <div onClick={onClick} className="bg-white rounded-xl p-4 flex gap-3 cursor-pointer">
    <div className="pt-1.5 shrink-0 w-2">
      {!item.readAt && <div className="w-2 h-2 rounded-full bg-brand" />}
    </div>
    <div className="flex flex-col gap-1 flex-1 min-w-0">
      <span
        className={`text-body-lg leading-5 line-clamp-2 ${item.readAt ? 'text-secondary' : 'font-semibold text-primary'}`}
      >
        {item.title}
      </span>
      <span className="text-body-md text-meta line-clamp-2">{item.excerpt}</span>
      <span className="text-body-sm text-muted">
        {item.senderName} · {item.scopeLabel} · {formatDateTime(item.sentAt)}
      </span>
    </div>
  </div>
);

export default AnnouncementItem;
