import { useQuery } from '@tanstack/react-query';
import { getAttendances } from './attendance.service';

export const useAttendances = (childId: number | undefined, month: string) =>
  useQuery({
    queryKey: ['children', childId ?? 0, 'attendances', month],
    queryFn: () => getAttendances(childId!, month),
    enabled: !!childId,
  });
