import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { Invoice } from './invoices.types';

export const fetchInvoices = (childId: number) => api.get<Invoice[]>(ENDPOINTS.INVOICES(childId));
