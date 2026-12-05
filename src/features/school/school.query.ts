import { useQuery } from '@tanstack/react-query';
import { getSchool } from './school.service';

export const useSchool = () =>
  useQuery({
    queryKey: ['school'],
    queryFn: getSchool,
    staleTime: 30 * 60 * 1000,
  });
