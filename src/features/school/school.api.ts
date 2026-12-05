import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { School } from './school.types';

type Nullable = 'slogan' | 'intro' | 'address' | 'hotline' | 'email' | 'workingHours';
type SchoolResponse = Omit<School, Nullable> & { [K in Nullable]: string | null };

export const fetchSchool = (appId: string) =>
  api.get<SchoolResponse>(ENDPOINTS.SCHOOL, { params: { app_id: appId } });
