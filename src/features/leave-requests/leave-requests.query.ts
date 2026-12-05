import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createLeaveRequest, getLeaveRequests } from './leave-requests.service';
import type { NewLeaveRequest } from './leave-requests.types';

const key = (childId: number) => ['children', childId, 'leave-requests'] as const;

export const useLeaveRequests = (childId: number | undefined) =>
  useQuery({
    queryKey: key(childId ?? 0),
    queryFn: () => getLeaveRequests(childId!),
    enabled: !!childId,
  });

export const useCreateLeaveRequest = (childId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: NewLeaveRequest) => createLeaveRequest(childId, body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key(childId) }),
  });
};
