import { USE_MOCK, delay } from '@/lib/mock';
import { fetchSchool } from './school.api';
import { schoolMock } from './school.mock';
import type { School } from './school.types';

export const getSchool = async (): Promise<School> => {
  if (USE_MOCK) return delay(schoolMock);
  const { data } = await fetchSchool();
  return data;
};
