import { useQuery, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { getAnnouncement, getAnnouncements } from './announcements.service';

export const ANNOUNCEMENTS_QUERY_KEY = ['announcements'] as const;

export const useAnnouncements = () =>
  useQuery({
    queryKey: ANNOUNCEMENTS_QUERY_KEY,
    queryFn: getAnnouncements,
  });

export const useUnreadAnnouncementCount = (): number => {
  const { data = [] } = useAnnouncements();
  return data.filter((a) => !a.readAt).length;
};

export const useAnnouncement = (id: number) => {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: [...ANNOUNCEMENTS_QUERY_KEY, id],
    queryFn: () => getAnnouncement(id),
  });

  React.useEffect(() => {
    if (query.isSuccess)
      queryClient.invalidateQueries({ queryKey: ANNOUNCEMENTS_QUERY_KEY, exact: true });
  }, [query.isSuccess, queryClient]);

  return query;
};
