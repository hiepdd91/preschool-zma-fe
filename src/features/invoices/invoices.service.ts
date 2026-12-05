import { USE_MOCK_PARENT, delay } from '@/lib/mock';
import { fetchInvoices } from './invoices.api';
import { invoicesMock } from './invoices.mock';
import type { Invoice } from './invoices.types';

export const getInvoices = async (childId: number): Promise<Invoice[]> => {
  if (USE_MOCK_PARENT) return delay(invoicesMock.filter((i) => i.childId === childId));
  const { data } = await fetchInvoices(childId);
  return data;
};
