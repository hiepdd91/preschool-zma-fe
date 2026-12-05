import { useQuery } from '@tanstack/react-query';
import { getComments } from './comments.service';

export const useComments = (childId: number | undefined, from: string, to: string) =>
  useQuery({
    queryKey: ['children', childId ?? 0, 'comments', from, to],
    queryFn: () => getComments(childId!, from, to),
    enabled: !!childId,
  });
