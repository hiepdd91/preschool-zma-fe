import { useQuery } from '@tanstack/react-query';
import { getInvoices } from './invoices.service';

export const useInvoices = (childId: number | undefined) =>
  useQuery({
    queryKey: ['children', childId ?? 0, 'invoices'],
    queryFn: () => getInvoices(childId!),
    enabled: !!childId,
  });
