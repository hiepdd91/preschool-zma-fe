import { useQuery } from '@tanstack/react-query';
import { getMe } from './me.service';

export const ME_QUERY_KEY = ['me'] as const;

export const useMe = () =>
  useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: getMe,
    staleTime: 5 * 60 * 1000,
  });
